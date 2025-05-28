"use client";
import React, { useState, useEffect, useRef } from "react";
import { Form, Input } from "antd";

const MAPBOX_TOKEN = "pk.dummy_token_for_demo_purposes";

const LocationDetails = ({ onBoardingData, setOnboardingData }) => {
  const [mapLoaded, setMapLoaded] = useState(false);
  const mapContainerRef = useRef(null);

  useEffect(() => {
    if (!window.mapboxgl) {
      const script = document.createElement("script");
      script.src = "https://api.mapbox.com/mapbox-gl-js/v2.15.0/mapbox-gl.js";
      script.async = true;
      script.onload = () => setMapLoaded(true);
      document.body.appendChild(script);

      const link = document.createElement("link");
      link.href = "https://api.mapbox.com/mapbox-gl-js/v2.15.0/mapbox-gl.css";
      link.rel = "stylesheet";
      document.head.appendChild(link);
    } else {
      setMapLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (mapLoaded && mapContainerRef.current && window.mapboxgl) {
      const mapboxgl = window.mapboxgl;
      mapboxgl.accessToken = MAPBOX_TOKEN;

      const [lat, lng] = onBoardingData?.latLong || [12.9, 77.6];
      const map = new mapboxgl.Map({
        container: mapContainerRef.current,
        style: "mapbox://styles/mapbox/streets-v12",
        center: [lng, lat],
        zoom: 14,
      });

      const marker = new mapboxgl.Marker({ draggable: true })
        .setLngLat([lng, lat])
        .addTo(map);

      marker.on("dragend", () => {
        const newLngLat = marker.getLngLat();
        setOnboardingData((prev) => ({
          ...prev,
          latLong: [newLngLat.lat, newLngLat.lng],
        }));
      });

      map.on("click", (e) => {
        marker.setLngLat(e.lngLat);
        setOnboardingData((prev) => ({
          ...prev,
          latLong: [e.lngLat.lat, e.lngLat.lng],
        }));
      });

      return () => map.remove();
    }
  }, [mapLoaded, onBoardingData?.latLong, setOnboardingData]);

  const handleChange = (key, value) => {
    setOnboardingData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <Form layout="vertical">
      {/* Landmark (you said to ignore functionality, keep display) */}
      <Form.Item
        label={
          <span className="font-medium text-[#121613] text-[16px]">
            Landmark / Area Reference
          </span>
        }
      >
        <Input
          placeholder="Search for Landmark / Area Reference"
          value={onBoardingData?.landmark || ""}
          onChange={(e) => handleChange("landmark", e.target.value)}
          className="font-medium text-[#858585] text-[16px] border border-[#e6e6e6] h-[3.2rem] rounded-xl"
        />
      </Form.Item>

      {/* Mapbox Map */}
      <div
        ref={mapContainerRef}
        className="w-full h-48 rounded-xl mb-4"
        style={{ border: "1px solid #e6e6e6" }}
      >
        {!mapLoaded && (
          <div className="flex items-center justify-center h-full text-gray-400">
            Loading map...
          </div>
        )}
      </div>

      {/* Precise Address */}
      <Form.Item
        label={
          <span className="font-medium text-[#121613] text-[16px]">
            Precise Address
          </span>
        }
      >
        <Input.TextArea
          style={{ resize: "none" }}
          placeholder="Enter a Precise Address"
          value={onBoardingData?.address || ""}
          onChange={(e) => handleChange("address", e.target.value)}
          rows={4}
          className="font-medium text-[#858585] text-[16px] border border-[#e6e6e6] rounded-xl"
        />
      </Form.Item>
    </Form>
  );
};

export default LocationDetails;
