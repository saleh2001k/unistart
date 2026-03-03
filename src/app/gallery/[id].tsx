import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Pressable, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { StyleSheet } from 'react-native-unistyles';

import { ThemedText } from '../../components/ThemedText';

const AnimatedImage = Animated.createAnimatedComponent(Image);

function getImageUrl(id: string, width: number, height: number): string {
  return `https://picsum.photos/seed/${id}/${Math.round(width)}/${Math.round(height)}`;
}

const FAKE_PHOTOS: Record<string, { id: string; title: string }> = {
  'photo-1': { id: 'photo-1', title: 'Sunset' },
  'photo-2': { id: 'photo-2', title: 'Mountains' },
  'photo-3': { id: 'photo-3', title: 'Beach' },
  'photo-4': { id: 'photo-4', title: 'Forest' },
  'photo-5': { id: 'photo-5', title: 'Ocean' },
  'photo-6': { id: 'photo-6', title: 'Sky' },
  'photo-7': { id: 'photo-7', title: 'Lavender' },
  'photo-8': { id: 'photo-8', title: 'Roses' },
  'photo-9': { id: 'photo-9', title: 'Lake' },
  'photo-10': { id: 'photo-10', title: 'Canyon' },
  'photo-11': { id: 'photo-11', title: 'Meadow' },
  'photo-12': { id: 'photo-12', title: 'Glacier' },
};

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
  header: {
    paddingHorizontal: theme.spacing[2],
    paddingTop: theme.spacing[2],
    paddingBottom: theme.spacing[1],
  },
  imageContainer: {
    flex: 1,
    paddingHorizontal: theme.spacing[2],
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    borderRadius: 16,
    overflow: 'hidden',
  },
  title: {
    marginTop: theme.spacing[2],
    paddingHorizontal: theme.spacing[2],
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: theme.spacing[3],
    paddingHorizontal: theme.spacing[3],
    borderRadius: 8,
    backgroundColor: theme.colors.button.primary,
    borderWidth: 1,
    borderColor: theme.colors.border.primary,
    marginHorizontal: theme.spacing[2],
    marginTop: theme.spacing[2],
  },
}));

export default function GalleryDetailScreen(): React.JSX.Element {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { height, width } = useWindowDimensions();
  const photo = id ? FAKE_PHOTOS[id] : null;

  if (!photo) {
    return (
      <View style={styles.container}>
        <ThemedText type="body">Photo not found</ThemedText>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <ThemedText type="link">Go back</ThemedText>
        </Pressable>
      </View>
    );
  }

  const imageHeight = Math.min(height * 0.5, width - 32);
  const imageUri = getImageUrl(photo.id, width - 32, imageHeight);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="label">Detail</ThemedText>
      </View>
      <View style={styles.imageContainer}>
        <AnimatedImage
          cachePolicy={'memory-disk'}
          sharedTransitionTag={photo.id}
          source={{ uri: imageUri }}
          style={[styles.image, { height: imageHeight }]}
          contentFit="cover"
        />
        <ThemedText type="title" style={styles.title}>
          {photo.title}
        </ThemedText>
        <ThemedText type="body" style={{ paddingHorizontal: 16, marginTop: 8 }}>
          This is a placeholder for the photo description. The shared element
          transition animates between the grid thumbnail and this full-size
          view.
        </ThemedText>
      </View>
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <ThemedText type="link">Back to gallery</ThemedText>
      </Pressable>
    </View>
  );
}
