import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { StyleSheet } from 'react-native-unistyles';

import { ThemedText } from '../../components/ThemedText';

const AnimatedImage = Animated.createAnimatedComponent(Image);

function getImageUrl(id: string, width: number, height: number): string {
  return `https://picsum.photos/seed/${id}/${Math.round(width)}/${Math.round(height)}`;
}

const FAKE_PHOTOS = [
  { id: 'photo-1', title: 'Sunset' },
  { id: 'photo-2', title: 'Mountains' },
  { id: 'photo-3', title: 'Beach' },
  { id: 'photo-4', title: 'Forest' },
  { id: 'photo-5', title: 'Ocean' },
  { id: 'photo-6', title: 'Sky' },
  { id: 'photo-7', title: 'Lavender' },
  { id: 'photo-8', title: 'Roses' },
  { id: 'photo-9', title: 'Lake' },
  { id: 'photo-10', title: 'Canyon' },
  { id: 'photo-11', title: 'Meadow' },
  { id: 'photo-12', title: 'Glacier' },
];

const COLS = 2;
const GAP = 12;

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
  header: {
    paddingHorizontal: theme.spacing[2],
    paddingTop: theme.spacing[3],
    paddingBottom: theme.spacing[2],
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: theme.spacing[2],
    paddingBottom: theme.spacing[3],
    gap: GAP,
  },
  itemWrapper: {
    width: '100%',
    maxWidth: 9999,
  },
  image: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  caption: {
    marginTop: theme.spacing[2],
    paddingHorizontal: 2,
  },
}));

export default function GalleryScreen(): React.JSX.Element {
  const { width } = useWindowDimensions();
  const router = useRouter();
  const itemSize = (width - 2 * 16 - GAP) / COLS;

  const goToDetail = (id: string) => {
    router.push({ pathname: '/gallery/[id]', params: { id } });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 24 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <ThemedText type="title">Gallery</ThemedText>
        <ThemedText type="subtitle" style={{ marginTop: 4 }}>
          Tap a photo for shared element transition
        </ThemedText>
      </View>
      <View style={[styles.grid, { gap: GAP }]}>
        {FAKE_PHOTOS.map((photo) => (
          <Pressable
            key={photo.id}
            style={[styles.itemWrapper, { width: itemSize }]}
            onPress={() => goToDetail(photo.id)}
          >
            <AnimatedImage
              cachePolicy={'memory-disk'}
              sharedTransitionTag={photo.id}
              source={{ uri: getImageUrl(photo.id, itemSize, itemSize) }}
              style={[styles.image, { width: itemSize, height: itemSize }]}
              contentFit="cover"
            />
            <ThemedText type="caption" style={styles.caption} numberOfLines={1}>
              {photo.title}
            </ThemedText>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}
