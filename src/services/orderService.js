import { db } from '../firebase/config';
import { collection, addDoc, query, where, orderBy, getDocs, doc, updateDoc } from 'firebase/firestore';

export const createOrder = async (userId, orderData) => {
  const order = {
    userId,
    ...orderData,
    createdAt: new Date(),
    status: 'pending'
  };
  
  const docRef = await addDoc(collection(db, 'orders'), order);
  return { id: docRef.id, ...order };
};

export const getUserOrders = async (userId) => {
  const q = query(
    collection(db, 'orders'),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc')
  );
  
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};

export const updateOrderStatus = async (orderId, status) => {
  await updateDoc(doc(db, 'orders', orderId), { status });
};