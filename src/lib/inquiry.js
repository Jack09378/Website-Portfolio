export function scrollToSection(id) {
  const element = document.querySelector(id);
  element?.scrollIntoView({ behavior: document.documentElement.dataset.motion === 'off' ? 'auto' : 'smooth', block: 'start' });
}

export function validateInquiry(formData) {
  const errors = {};

  if (!formData.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!formData.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(formData.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!formData.projectDescription.trim() || formData.projectDescription.trim().length < 15) {
    errors.projectDescription =
      'Please share a brief description of your project (at least 15 characters).';
  }

  return errors;
}

export function createInquiryPayload(formData) {
  return {
    fullName: formData.fullName.trim(),
    email: formData.email.trim(),
    businessName: formData.businessName.trim() || 'N/A',
    websiteType: formData.websiteType,
    requiredFeatures: formData.requiredFeatures,
    estimatedBudget: formData.estimatedBudget,
    projectDescription: formData.projectDescription.trim(),
    status: 'new',
    createdAt: new Date().toISOString(),
  };
}
