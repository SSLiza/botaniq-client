// Minimal React shapes to satisfy TypeScript when @types/react isn't installed
declare module 'react' {
  export function useState<T>(initial?: T | (() => T)): [T, (v: any) => void];
  export function useEffect(...args: any[]): void;
  export function useMemo<T>(fn: () => T, deps: any[]): T;
  export const Fragment: any;
  const React: any;
  export default React;
}

declare module 'react/jsx-runtime' {
  export function jsx(type: any, props?: any, key?: any): any;
  export function jsxs(type: any, props?: any, key?: any): any;
  export function jsxDEV(type: any, props?: any, key?: any): any;
}

declare module '@gravity-ui/icons';
declare module '@gravity-ui/icons/*';

declare module 'mongodb';

declare module 'next/navigation' {
  export function usePathname(): string;
  export function useRouter(): any;
}

declare module 'better-auth';
declare module 'better-auth/*';
declare module 'better-auth/react';
declare module 'better-auth/next-js';

// Provide a basic JSX IntrinsicElements to silence JSX element type errors
declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}

// Minimal process env typings to avoid 'process' unknown errors
declare const process: {
  env: {
    NODE_ENV?: string;
    NEXT_PUBLIC_API_URL?: string;
    NEXT_PUBLIC_APP_URL?: string;
    GOOGLE_CLIENT_ID?: string;
    GOOGLE_CLIENT_SECRET?: string;
    MONGODB_URI?: string;
    BETTER_AUTH_SECRET?: string;
    [key: string]: string | undefined;
  };
};
