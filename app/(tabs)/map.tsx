import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer, EmptyState, ErrorState, Skeleton } from '@/components/ui';
import { RestaurantMap, type MapPoint } from '@/components/RestaurantMap';
import { useRestaurants } from '@/hooks/useRestaurants';

export default function MapScreen() {
  const router = useRouter();
  const { data: items = [], isLoading, isError, refetch } = useRestaurants();

  const points: MapPoint[] = items
    .filter((r) => r.latitude != null && r.longitude != null)
    .map((r) => ({
      id: r.id,
      name: r.name,
      latitude: r.latitude as number,
      longitude: r.longitude as number,
      zone: r.zone,
      consensus: r.consensus,
    }));

  const openRestaurant = (id: string) =>
    router.push({ pathname: '/restaurant/[id]/overview', params: { id } });

  if (isLoading) {
    return (
      <ScreenContainer>
        <Skeleton className="mt-3 h-full w-full" />
      </ScreenContainer>
    );
  }
  if (isError) {
    return (
      <ScreenContainer>
        <ErrorState message="Couldn’t load the map." onRetry={() => refetch()} />
      </ScreenContainer>
    );
  }
  if (points.length === 0) {
    return (
      <ScreenContainer>
        <EmptyState
          icon="map-outline"
          title="No locations yet"
          body="Restaurants need coordinates to appear on the map."
        />
      </ScreenContainer>
    );
  }

  return (
    <View className="flex-1 bg-base dark:bg-base-dark">
      <View className="px-4 pb-2 pt-1">
        <Text className="font-sans text-xs text-muted dark:text-muted-dark">
          {points.length} places
        </Text>
      </View>
      <RestaurantMap points={points} onSelect={openRestaurant} />
    </View>
  );
}
