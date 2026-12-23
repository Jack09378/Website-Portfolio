import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';

export function saveInquiry(payload, uid) {
  return addDoc(collection(db, 'project_inquiries'), {
    ...payload,
    submittedByUid: uid,
    serverCreatedAt: serverTimestamp(),
  });
}
