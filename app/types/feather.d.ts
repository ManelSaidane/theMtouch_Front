// types/feather.d.ts
interface Window {
    feather?: {
      replace: () => void;
    };
  }
  
  declare global {
    interface Window {
      feather?: {
        replace: () => void;
      };
    }
  }