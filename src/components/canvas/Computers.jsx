/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
/* eslint-disable react/no-unknown-property */
import React, { useState, useEffect } from "react";
import CanvasLoader from "../Loader";

const Computers = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [iframeHeight, setIframeHeight] = useState("600px");

  useEffect(() => {
    const updateDimensions = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setIframeHeight("400px");
      } else if (width < 1024) {
        setIframeHeight("500px");
      } else {
        setIframeHeight("600px");
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  return (
    <div className="model-showcase">
      <div className="model-stage">
        <div className="model-container" style={{ height: iframeHeight }}>
          <div className={`model-content ${isLoaded ? 'loaded' : ''}`}>
            <iframe
              src="https://my.spline.design/robotfollowcursorforlandingpage-TrpxzezDSAmNcutyQJdtXZQv/"
              frameBorder="0"
              className="spline-model"
              title="3D Robot Model"
              onLoad={() => setIsLoaded(true)}
              style={{
                width: '100%',
                height: '100%',
                border: 'none',
                background: 'transparent',
                pointerEvents: 'auto'
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export const ComputersCanvas = () => {
  return (
    <div className="computer-canvas-container">
      <Computers />
    </div>
  );
};

// Error Boundary Component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.log('3D Model Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-center">
            <h3 className="text-2xl text-gray-700 dark:text-gray-300">
              Interactive 3D Model
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Temporarily unavailable
            </p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ComputersCanvas;