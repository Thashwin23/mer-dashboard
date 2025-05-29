"use client";
import React, { useState, useEffect, useRef } from "react";
import { Form, Input } from "antd";
import mbxGeocoding from "@mapbox/mapbox-sdk/services/geocoding";

const MAPBOX_TOKEN =
  "pk.eyJ1IjoiYW1ydXRociIsImEiOiJja241aWc4cWwwNGhlMnZzNmg1MnVjZXc5In0.IPxiyz2hzZXY5RZIWc40nA";
const geocodingClient = mbxGeocoding({ accessToken: MAPBOX_TOKEN });

const LocationDetails = ({ onBoardingData, setOnboardingData }) => {
  const [mapLoaded, setMapLoaded] = useState(false);
  const mapContainerRef = useRef(null);
  const markerRef = useRef(null);
  const mapRef = useRef(null);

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

      const isValidLatLong =
        Array.isArray(onBoardingData?.latLong) &&
        onBoardingData.latLong.length === 2 &&
        typeof onBoardingData.latLong[0] === "number" &&
        typeof onBoardingData.latLong[1] === "number" &&
        !isNaN(onBoardingData.latLong[0]) &&
        !isNaN(onBoardingData.latLong[1]);

      const [lat, lng] = isValidLatLong ? onBoardingData.latLong : [12.9, 77.6];

      if (!isValidLatLong) {
        setOnboardingData((prev) => ({ ...prev, latLong: [12.9, 77.6] }));
      }

      const map = new mapboxgl.Map({
        container: mapContainerRef.current,
        style: "mapbox://styles/mapbox/streets-v12",
        center: [lng, lat],
        zoom: 14,
      });

      mapRef.current = map;

      const marker = new mapboxgl.Marker({ draggable: true })
        .setLngLat([lng, lat])
        .addTo(map);

      markerRef.current = marker;

      marker.on("dragend", () => {
        const newLngLat = marker.getLngLat();
        updateLocation(newLngLat.lat, newLngLat.lng);
      });

      map.on("click", (e) => {
        marker.setLngLat(e.lngLat);
        updateLocation(e.lngLat.lat, e.lngLat.lng);
      });

      return () => map.remove();
    }
  }, [mapLoaded]);

  const updateLocation = async (lat, lng) => {
    try {
      const response = await geocodingClient
        .reverseGeocode({
          query: [lng, lat],
          limit: 1,
        })
        .send();

      const address = response.body.features[0]?.place_name || "";

      setOnboardingData((prev) => ({
        ...prev,
        latLong: [lat, lng],
        address,
      }));
    } catch (error) {
      console.error("Reverse geocoding failed:", error);
    }
  };

  const handleSearch = async (value) => {
    try {
      const response = await geocodingClient
        .forwardGeocode({
          query: value,
          limit: 1,
        })
        .send();
      console.log(response?.body?.features);
      const feature = response.body.features[0];
      if (feature) {
        const [lng, lat] = feature.center;
        if (markerRef.current && mapRef.current) {
          markerRef.current.setLngLat([lng, lat]);
          mapRef.current.flyTo({ center: [lng, lat], zoom: 15 });
        }
        updateLocation(lat, lng);
      }
    } catch (error) {
      console.error("Geocoding failed:", error);
    }
  };

  const handleChange = (key, value) => {
    setOnboardingData((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <Form layout="vertical">
      {/* Landmark Search (global) */}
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
          onChange={(e) => {
            handleChange("landmark", e.target.value);
            handleSearch(e.target.value);
          }}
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
