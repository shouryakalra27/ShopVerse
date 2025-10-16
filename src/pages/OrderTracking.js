import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const OrderTracking = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const foundOrder = orders.find(o => o.id.toString() === orderId);
    setOrder(foundOrder);
  }, [orderId]);

  if (!order) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Order not found</h2>
          <Link to="/orders" className="text-blue-600 hover:underline">Back to Orders</Link>
        </div>
      </div>
    );
  }

  const trackingSteps = [
    { status: 'confirmed', label: 'Order Confirmed', completed: true },
    { status: 'processing', label: 'Processing', completed: ['processing', 'shipped', 'delivered'].includes(order.status) },
    { status: 'shipped', label: 'Shipped', completed: ['shipped', 'delivered'].includes(order.status) },
    { status: 'delivered', label: 'Delivered', completed: order.status === 'delivered' }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-8">
          <Link to="/orders" className="text-blue-600 hover:underline mb-4 inline-block">← Back to Orders</Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Track Order #{order.id}</h1>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
          <div className="flex justify-between items-center mb-8">
            {trackingSteps.map((step, index) => (
              <div key={step.status} className="flex flex-col items-center flex-1">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  step.completed ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-600'
                }`}>
                  {step.completed ? '✓' : index + 1}
                </div>
                <span className={`text-sm mt-2 ${step.completed ? 'text-green-600' : 'text-gray-500'}`}>
                  {step.label}
                </span>
                {index < trackingSteps.length - 1 && (
                  <div className={`h-1 w-full mt-4 ${step.completed ? 'bg-green-500' : 'bg-gray-300'}`} />
                )}
              </div>
            ))}
          </div>

          <div className="border-t pt-6">
            <h3 className="font-semibold mb-4">Order Details</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">Order Date:</span>
                <p>{new Date(order.date).toLocaleDateString()}</p>
              </div>
              <div>
                <span className="text-gray-500">Total Amount:</span>
                <p>₹{order.total.toFixed(2)}</p>
              </div>
              <div>
                <span className="text-gray-500">Payment Method:</span>
                <p>{order.formData.paymentMethod === 'card' ? 'Credit Card' : 'UPI'}</p>
              </div>
              <div>
                <span className="text-gray-500">Delivery Address:</span>
                <p>{order.formData.billingAddress}, {order.formData.billingCity}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h3 className="font-semibold mb-4">Items in this order</h3>
          <div className="space-y-4">
            {order.items.map((item) => (
              <div key={item.id} className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                <div className="flex-1">
                  <h4 className="font-medium">{item.name}</h4>
                  <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                </div>
                <span className="font-medium">₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;