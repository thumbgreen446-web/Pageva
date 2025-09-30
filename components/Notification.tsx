import React, { useEffect, useState } from 'react';
import CheckCircleIcon from './icons/CheckCircleIcon';
import XCircleIcon from './icons/XCircleIcon';
import XMarkIcon from './icons/XMarkIcon';

interface NotificationProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({ message, type, onClose }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Enter animation
    setShow(true);

    const timer = setTimeout(() => {
      // Exit animation
      setShow(false);
      // Allow time for animation before unmounting
      setTimeout(onClose, 300);
    }, 4000);

    return () => clearTimeout(timer);
  }, [message, type, onClose]);
  
  const handleClose = () => {
      setShow(false);
      setTimeout(onClose, 300);
  }

  const isSuccess = type === 'success';
  
  const baseClasses = "fixed bottom-5 right-5 z-50 w-full max-w-sm rounded-lg shadow-lg bg-light-panel dark:bg-dark-panel border border-light-border dark:border-dark-border transition-all duration-300 ease-in-out";
  const transformClasses = show ? 'transform-none opacity-100' : 'translate-y-10 opacity-0';

  return (
    <div className={`${baseClasses} ${transformClasses}`}>
      <div className="p-4">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            {isSuccess ? (
              <CheckCircleIcon className="h-6 w-6 text-green-500" aria-hidden="true" />
            ) : (
              <XCircleIcon className="h-6 w-6 text-red-500" aria-hidden="true" />
            )}
          </div>
          <div className="ml-3 w-0 flex-1 pt-0.5">
            <p className="text-sm font-medium text-light-text-primary dark:text-dark-text-primary">{isSuccess ? 'Success' : 'Error'}</p>
            <p className="mt-1 text-sm text-light-text-secondary dark:text-dark-text-secondary">{message}</p>
          </div>
          <div className="ml-4 flex flex-shrink-0">
            <button
              type="button"
              onClick={handleClose}
              className="inline-flex rounded-md bg-light-panel dark:bg-dark-panel text-light-text-secondary dark:text-dark-text-secondary hover:text-light-text-primary dark:hover:text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 focus:ring-offset-light-panel dark:focus:ring-offset-dark-panel"
            >
              <span className="sr-only">Close</span>
              <XMarkIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notification;