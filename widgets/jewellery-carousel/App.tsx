import React, { useEffect, useState } from "react";
import Carousel from "./components/Carousel";
import "./styles.css";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  link: string;
  score: number;
  matchReason: string;
}

interface McpOutput {
  products?: Product[];
  error?: string;
}

export const App: React.FC = () => {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Extract products directly from the tool output
    const getProducts = (openaiObj: any): McpOutput | null => {
      console.log("[Widget] Received window.openai:", JSON.stringify(openaiObj, null, 2));
      if (!openaiObj) return null;

      try {
        const output = openaiObj.toolOutput;
        
        // Check if structuredContent is directly on openaiObj
        if (openaiObj.structuredContent?.products) {
           return { products: openaiObj.structuredContent.products };
        }

        // If the Apps SDK provides structuredContent inside toolOutput
        if (output && output.structuredContent) {
          if (output.structuredContent.products) {
            return { products: output.structuredContent.products };
          }
          if (output.structuredContent.error) {
            return { error: output.structuredContent.error };
          }
        }
        
        // Fallback: Check if toolOutput ITSELF is the structured content
        if (output && output.products) {
          return { products: output.products };
        }

      } catch (err) {
        console.error("[Widget] Failed to extract products:", err);
      }

      return null;
    };

    const handleGlobalsUpdate = () => {
      const openai = (window as any).openai;
      if (!openai) return;

      const output = getProducts(openai);
      if (output) {
        setIsLoading(false);
        if (output.error) {
          setErrorMessage(output.error);
          setProducts([]);
        } else if (output.products) {
          setProducts(output.products);
          setErrorMessage(null);
        }
      } else {
        // If window.openai is defined but toolOutput is empty, it means the tool call is still running
        setIsLoading(true);
      }
    };

    // Subscriptions to ChatGPT Apps SDK global updates
    window.addEventListener("openai:set_globals", handleGlobalsUpdate);

    // Initial check
    handleGlobalsUpdate();

    // Polling fallback to ensure sync in all circumstances
    const interval = setInterval(handleGlobalsUpdate, 150);

    return () => {
      window.removeEventListener("openai:set_globals", handleGlobalsUpdate);
      clearInterval(interval);
    };
  }, []);

  if (isLoading) {
    return (
      <div className="carousel-loading-container">
        <div className="luxury-spinner">
          <div className="spinner-ring" />
          <span className="loading-text">Curating bespoke selections...</span>
        </div>
      </div>
    );
  }

  if (errorMessage) {
    return (
      <div className="empty-state-container error-state">
        <div className="empty-state-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h3 className="empty-state-title">Recommendation Error</h3>
        <p className="empty-state-message">{errorMessage}</p>
      </div>
    );
  }

  return (
    <div className="widget-app">
      <Carousel products={products || []} />
    </div>
  );
};

export default App;
