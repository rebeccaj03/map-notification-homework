import { StyleSheet, View, Text, Pressable } from "react-native";
import MapView, { Marker, Callout } from "react-native-maps";
import React, { useRef, useEffect } from "react";
import { useLocalSearchParams } from "expo-router";

const map = () => {
  const mapRef = useRef<MapView | null>(null);
  const params = useLocalSearchParams();

  // Array of event locations
  const events = [
    {
      id: 1,
      title: "Basketball Game",
      description: "Exciting game at TD Arena",
      latitude: 32.7855,
      longitude: 79.9344,
    },
    {
      id: 2,
      title: "Free Coffee",
      description: "Enjoy a free coffee from Starbucks",
      latitude: 32.7842,
      longitude: 79.9398,
    },
    {
      id: 3,
      title: "Dance Showcase in Simons",
      description: "Watch a dance concert performed, chroeographed, and produced by CofC students",
      latitude: 32.7845,
      longitude: 79.9369,
    },
  ];

  // Auto-zoom to event if route params exist
  useEffect(() => {
    if (params?.lat && params?.lng && mapRef.current) {
      const lat = Array.isArray(params.lat) ? params.lat[0] : params.lat;
      const lng = Array.isArray(params.lng) ? params.lng[0] : params.lng;
      
      mapRef.current.animateToRegion(
        {
          latitude: parseFloat(lat),
          longitude: parseFloat(lng),
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        },
        500 // Animation duration in ms
      );
    }
  }, [params]);

  const fitAllEvents = () => {
    if (mapRef.current) {
      const coordinates = events.map((event) => ({
        latitude: event.latitude,
        longitude: event.longitude,
      }));
      mapRef.current.fitToCoordinates(coordinates, {
        edgePadding: { top: 50, right: 50, bottom: 50, left: 50 },
        animated: true,
      });
    }
  };

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={{
          latitude: 32.7765,
          longitude: -79.9311,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
        showsUserLocation={true}
      >
        {events.map((event) => (
          <Marker
            key={event.id}
            coordinate={{
              latitude: event.latitude,
              longitude: event.longitude,
            }}
          >
            <Callout tooltip={true}>
              <View style={styles.calloutContainer}>
                <Text style={styles.calloutTitle}>{event.title}</Text>
                <Text style={styles.calloutDescription}>{event.description}</Text>
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>

      <Pressable style={styles.fitButton} onPress={fitAllEvents}>
        <Text style={styles.fitButtonText}>Fit All Events</Text>
      </Pressable>
    </View>
  );
};

export default map;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  calloutContainer: {
    padding: 10,
    backgroundColor: "#fff",
    borderRadius: 8,
    minWidth: 150,
  },
  calloutTitle: {
    fontWeight: "bold",
    fontSize: 14,
    marginBottom: 5,
    color: "#000",
  },
  calloutDescription: {
    fontSize: 12,
    color: "#666",
  },
  fitButton: {
    position: "absolute",
    bottom: 30,
    right: 30,
    backgroundColor: "#007AFF",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  fitButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
});
