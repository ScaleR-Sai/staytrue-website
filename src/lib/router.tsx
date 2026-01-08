import { useState, useEffect, createContext, useContext, ReactNode } from 'react';

interface RouterContextType {
  currentPath: string;
  navigate: (path: string) => void;
  params: Record<string, string>;
}

const RouterContext = createContext<RouterContextType>({
  currentPath: '/',
  navigate: () => {},
  params: {},
});

export function useRouter() {
  return useContext(RouterContext);
}

export function Router({ children }: { children: ReactNode }) {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [params, setParams] = useState<Record<string, string>>({});

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo(0, 0);
  };

  return (
    <RouterContext.Provider value={{ currentPath, navigate, params }}>
      {children}
    </RouterContext.Provider>
  );
}

interface RouteProps {
  path: string;
  component: React.ComponentType<any>;
}

export function Route({ path, component: Component }: RouteProps) {
  const { currentPath } = useRouter();
  
  // Simple path matching (supports exact match and dynamic segments)
  const pathRegex = new RegExp(
    '^' + path.replace(/:\w+/g, '([^/]+)') + '$'
  );
  const match = currentPath.match(pathRegex);
  
  if (!match) return null;
  
  // Extract params from dynamic segments
  const paramNames = (path.match(/:\w+/g) || []).map(p => p.slice(1));
  const params = paramNames.reduce((acc, name, i) => {
    acc[name] = match[i + 1];
    return acc;
  }, {} as Record<string, string>);
  
  return <Component params={params} />;
}
