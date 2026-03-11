import { useState, useCallback, useEffect } from "react";

interface Server {
  _id: string;
  name: string;
  url: string;
  status: string;
  priority: number;
}

export function useStreaming(initialServers: Server[]) {
  const [servers, setServers] = useState<Server[]>(initialServers);
  const [currentServerIndex, setCurrentServerIndex] = useState(0);
  const [errorCount, setErrorCount] = useState(0);

  const currentServer = servers[currentServerIndex];

  const switchToNextServer = useCallback(() => {
    if (currentServerIndex < servers.length - 1) {
      setCurrentServerIndex((prev) => prev + 1);
      setErrorCount(0);
      return true;
    }
    return false;
  }, [currentServerIndex, servers.length]);

  const reportError = useCallback(() => {
    setErrorCount((prev) => prev + 1);
    // If we have multiple errors on the same server, switch
    if (errorCount >= 2) {
      return switchToNextServer();
    }
    return false;
  }, [errorCount, switchToNextServer]);

  return {
    currentServer,
    switchToNextServer,
    reportError,
    hasMoreServers: currentServerIndex < servers.length - 1,
  };
}
