import { useRouter } from "expo-router";
import { Button } from "@react-navigation/elements";
import getDistance from "geolib/es/getPreciseDistance";
import { Text, View } from "react-native";
import * as Location from "expo-location";
import * as Notifications from "expo-notifications";
import { useEffect, useState } from "react";

export default function Index() {
  const router = useRouter();
  const [notifiedEvents, setNotifiedEvents] = useState(new Set());

  // Event locations (same as in map.tsx)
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

  // Request location permissions
  const requestLocationPermission = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      console.log("Location permissions denied");
      return;
    }

    // Start watching location
    startLocationTracking();
  };

  // Start tracking user location
  const startLocationTracking = async () => {
    const subscription = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.High,
        timeInterval: 1000, // Update every 1 second
        distanceInterval: 10, // Or every 10 meters
      },
      (location) => {
        const userLat = location.coords.latitude;
        const userLng = location.coords.longitude;

        // Check distance to each event
        events.forEach((event) => {
          const distanceToEvent = getDistance(
            { latitude: userLat, longitude: userLng },
            { latitude: event.latitude, longitude: event.longitude }
          );

          // Fire notification if within 100 meters and not already notified
          if (distanceToEvent <= 100 && !notifiedEvents.has(event.id)) {
            triggerNotification(event, distanceToEvent);
            setNotifiedEvents((prev) => new Set([...prev, event.id]));
          }
        });
      }
    );
  };

  // Trigger local notification
  const triggerNotification = async (event: any, distance: number) => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: `You're near ${event.title}!`,
        body: `${event.description} (${distance.toFixed(0)}m away)`,
        data: {
          eventId: event.id,
          eventTitle: event.title,
          latitude: event.latitude,
          longitude: event.longitude,
        },
      },
      trigger: null, // Fire immediately
    });
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Welcome!</Text>
      <Button onPress={requestLocationPermission}>
        Enable Location Tracking
      </Button>
      <Button onPress={() => router.push("/(tabs)/map")}>
        View Campus Map
      </Button>
    </View>
  );
}
