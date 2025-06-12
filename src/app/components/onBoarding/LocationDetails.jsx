"use client";
import React, { useState, useEffect, useRef } from "react";
import { Form, Input, Select } from "antd";
import mbxGeocoding from "@mapbox/mapbox-sdk/services/geocoding";

const MAPBOX_TOKEN =
  "pk.eyJ1IjoiYW1ydXRociIsImEiOiJja241aWc4cWwwNGhlMnZzNmg1MnVjZXc5In0.IPxiyz2hzZXY5RZIWc40nA";
const geocodingClient = mbxGeocoding({ accessToken: MAPBOX_TOKEN });

const LocationDetails = ({ onBoardingData, setOnboardingData, cityData }) => {
  console.log(onBoardingData, "onBoardingData");
  const [mapLoaded, setMapLoaded] = useState(false);
  const mapContainerRef = useRef(null);
  const markerRef = useRef(null);
  const mapRef = useRef(null);

  const selectedCity = cityData?.find(
    (c) => c._id === onBoardingData?.city?.cityId
  );
  const cityName = selectedCity?.name || "";

  const isValidLatLong =
    Array.isArray(onBoardingData?.latLong) &&
    onBoardingData.latLong.length === 2 &&
    typeof onBoardingData.latLong[0] === "number" &&
    typeof onBoardingData.latLong[1] === "number" &&
    !isNaN(onBoardingData.latLong[0]) &&
    !isNaN(onBoardingData.latLong[1]);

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
    const initializeMap = async () => {
      if (!mapLoaded || !mapContainerRef.current || !window.mapboxgl) return;
      const mapboxgl = window.mapboxgl;
      mapboxgl.accessToken = MAPBOX_TOKEN;

      let lat = 19.076;
      let lng = 72.8777; // Default to Mumbai

      if (isValidLatLong) {
        [lat, lng] = onBoardingData.latLong;
      } else if (cityName) {
        try {
          const res = await geocodingClient
            .forwardGeocode({ query: cityName, limit: 1 })
            .send();
          const feature = res.body.features[0];
          if (feature) {
            [lng, lat] = feature.center;
            setOnboardingData((prev) => ({
              ...prev,
              latLong: [lat, lng],
              address: feature.place_name || prev.address,
            }));
          }
        } catch (err) {
          console.error("Failed to fetch city location:", err);
        }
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
    };

    initializeMap();

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [mapLoaded, isValidLatLong, cityName]);

  const updateLocation = async (lat, lng) => {
    try {
      const response = await geocodingClient
        .reverseGeocode({ query: [lng, lat], limit: 1 })
        .send();

      const address = response.body.features[0]?.place_name || "";

      setOnboardingData((prev) => ({
        ...prev,
        latLong: [lat, lng],
        address,
        city: prev.city,
      }));
    } catch (error) {
      console.error(error);
    }
  };

  const handleSearch = async (value) => {
    if (!cityName) return;

    try {
      const query = `${value}, ${cityName}`;
      const response = await geocodingClient
        .forwardGeocode({ query, limit: 1 })
        .send();
      const feature = response.body.features[0];

      if (!feature || !feature.place_name.includes(cityName)) {
        return;
      }

      const [lng, lat] = feature.center;
      if (markerRef.current && mapRef.current) {
        markerRef.current.setLngLat([lng, lat]);
        mapRef.current.flyTo({ center: [lng, lat], zoom: 15 });
      }
      updateLocation(lat, lng);
    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (key, value) => {
    setOnboardingData((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <Form layout="vertical">
      {/* City Dropdown */}
      <Form.Item
        label={
          <span className="font-medium text-[#121613] text-[16px]">City</span>
        }
      >
        <Select
          showSearch
          placeholder="Select your city"
          value={onBoardingData?.city?.cityName || undefined}
          onChange={async (_id) => {
            const selected = cityData.find((c) => c._id === _id);
            if (!selected) return;

            handleChange("city", {
              cityId: selected._id,
              cityName: selected.name,
            });

            try {
              const res = await geocodingClient
                .forwardGeocode({ query: selected.name, limit: 1 })
                .send();

              const feature = res.body.features[0];
              if (feature) {
                const [lng, lat] = feature.center;

                if (markerRef.current && mapRef.current) {
                  markerRef.current.setLngLat([lng, lat]);
                  mapRef.current.flyTo({ center: [lng, lat], zoom: 14 });
                }

                setOnboardingData((prev) => ({
                  ...prev,
                  latLong: [lat, lng],
                  address: feature.place_name || "",
                }));
              }
            } catch (err) {
              console.error(err);
            }
          }}
          className="!font-medium !text-[#858585] !text-[16px] h-[3.2rem] rounded-xl"
          optionFilterProp="children"
        >
          {cityData?.map((city) => (
            <Select.Option
              key={city._id}
              value={city._id}
              className="!font-medium !text-[#151515] !text-[14px]"
            >
              {city.name}
            </Select.Option>
          ))}
        </Select>
      </Form.Item>

      {/* Landmark Input */}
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
        {!mapLoaded ? (
          <div className="flex items-center justify-center h-full text-gray-400">
            Loading map...
          </div>
        ) : !isValidLatLong ? (
          <div className="flex items-center justify-center h-full text-gray-400">
            Select a city or enter a landmark to view map
          </div>
        ) : null}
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
