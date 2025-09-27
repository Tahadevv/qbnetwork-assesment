export const generateOtpCode = (digits = 6) => {
  const min = Math.pow(10, digits - 1);
  const max = Math.pow(10, digits) - 1;
  return String(Math.floor(Math.random() * (max - min + 1)) + min);
};

export const getExpiryDate = (ttlSeconds = 300) => {
  return new Date(Date.now() + ttlSeconds * 1000);
};


