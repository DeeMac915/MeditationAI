// Guest ID management for client-side storage
export const getOrSetGuestId = (): string => {
  const GUEST_ID_KEY = 'meditation_guest_id';
  const EXPIRY_KEY = 'meditation_guest_id_expiry';
  
  console.log('GuestId: Checking for existing guest ID');
  
  // Check if we have a valid guest ID
  const existingId = localStorage.getItem(GUEST_ID_KEY);
  const expiry = localStorage.getItem(EXPIRY_KEY);
  
  if (existingId && expiry) {
    const expiryDate = new Date(expiry);
    if (expiryDate > new Date()) {
      console.log('GuestId: Using existing guest ID:', existingId);
      return existingId;
    } else {
      console.log('GuestId: Existing guest ID expired, creating new one');
      localStorage.removeItem(GUEST_ID_KEY);
      localStorage.removeItem(EXPIRY_KEY);
    }
  }
  
  // Generate new guest ID
  const newGuestId = crypto.randomUUID();
  const expiryDate = new Date();
  expiryDate.setDate(expiryDate.getDate() + 30); // 30 days from now
  
  localStorage.setItem(GUEST_ID_KEY, newGuestId);
  localStorage.setItem(EXPIRY_KEY, expiryDate.toISOString());
  
  console.log('GuestId: Created new guest ID:', newGuestId);
  return newGuestId;
};

export const clearGuestId = (): void => {
  localStorage.removeItem('meditation_guest_id');
  localStorage.removeItem('meditation_guest_id_expiry');
  console.log('GuestId: Cleared guest ID');
};