import { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useFirebaseAuth } from './index';
import { appId, db } from '../lib/firebase';
import { INITIAL_FORM_DATA } from '../data/siteData';
import { validateInquiry, createInquiryPayload } from '../lib/inquiry';

export function useInquiryForm() {
  const user = useFirebaseAuth();

  // Contact form state
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
  const [submitErrorMsg, setSubmitErrorMsg] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState(null);

  // Toggle feature selection in inquiry form
  const toggleFeature = (feature) => {
    setFormData((prev) => {
      const exists = prev.requiredFeatures.includes(feature);
      return {
        ...prev,
        requiredFeatures: exists
          ? prev.requiredFeatures.filter((f) => f !== feature)
          : [...prev.requiredFeatures, feature],
      };
    });
  };

  // Submit inquiry to Firestore
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus(null);
    setSubmitErrorMsg('');

    const errors = validateInquiry(formData);
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setIsSubmitting(true);

    const payload = createInquiryPayload(formData);

    try {
      if (!db || !user) {
        throw new Error('Firebase is unavailable or authentication is not ready.');
      }

      const inquiriesRef = collection(
        db,
        'artifacts',
        appId,
        'public',
        'data',
        'project_inquiries'
      );
      await addDoc(inquiriesRef, {
        ...payload,
        submittedByUid: user.uid,
        serverCreatedAt: serverTimestamp(),
      });

      setSubmittedSummary(payload);
      setSubmitStatus('success');
      setFormData(INITIAL_FORM_DATA);
      setFormErrors({});
    } catch (err) {
      console.error('Error submitting project inquiry:', err);
      setSubmitStatus('error');
      setSubmitErrorMsg(
        'We encountered an issue saving your inquiry. Please try again or reach out directly via email or WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };
  return {
    formData, setFormData, formErrors, isSubmitting,
    submitStatus, setSubmitStatus, submitErrorMsg,
    submittedSummary, setSubmittedSummary, handleFormSubmit, toggleFeature,
  };
}
