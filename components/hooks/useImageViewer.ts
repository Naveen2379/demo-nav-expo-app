import { useCallback, useState } from "react";

function useImageViewer() {
  const [viewerUri, setViewerUri] = useState<string | null>(null);
  const [viewerVisible, setViewerVisible] = useState(false);

  const openViewer = useCallback((uri?: string) => {
    if (uri) {
      setViewerUri(uri);
      setViewerVisible(true);
    }
  }, []);

  const closeViewer = useCallback(() => {
    setViewerVisible(false);
    setViewerUri(null);
  }, []);

  return {
    viewerUri,
    viewerVisible,
    openViewer,
    closeViewer,
  };
}


export default useImageViewer;