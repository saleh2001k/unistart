import type { SkImage } from '@shopify/react-native-skia';
import {
  Canvas,
  Circle,
  Group,
  Image,
  makeImageFromView,
  Mask,
  Rect,
} from '@shopify/react-native-skia';
import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { Dimensions, PixelRatio, StyleSheet, View } from 'react-native';
import { useSharedValue, withTiming } from 'react-native-reanimated';

import { getStoredReduceMotion } from '../../store/themePreferences';
import {
  DEFAULT_ANIMATION_DURATION,
  DEFAULT_ANIMATION_TYPE,
  DEFAULT_EASING,
  DEFAULT_SWITCH_DELAY,
} from './conf';
import { getEasingFunction, getMaxRadius, wait } from './helpers';
import {
  AnimationType,
  ThemeMode,
  type ThemeSwitcherProps,
  type ThemeSwitcherRef,
} from './types';

export const ThemeSwitcher = forwardRef<ThemeSwitcherRef, ThemeSwitcherProps>(
  (
    {
      theme,
      onThemeChange,
      children,
      animationDuration = DEFAULT_ANIMATION_DURATION,
      animationType = DEFAULT_ANIMATION_TYPE,
      style,
      onAnimationStart,
      onAnimationComplete,
      switchDelay = DEFAULT_SWITCH_DELAY,
      easing = DEFAULT_EASING,
    },
    ref,
  ) => {
    const pd = PixelRatio.get();
    const viewRef = useRef<View>(null);
    const [overlay, setOverlay] = useState<SkImage | null>(null);
    const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } =
      Dimensions.get('screen');

    const circleRadius = useSharedValue(0);
    const circleCenterX = useSharedValue(SCREEN_WIDTH / 2);
    const circleCenterY = useSharedValue(SCREEN_HEIGHT / 2);
    const wipePosition = useSharedValue(0);

    // Ref-based animation guard: synchronous check, immune to stale closures
    const isAnimatingRef = useRef(false);
    // Tracks the native SkImage GPU texture for explicit disposal
    const overlayRef = useRef<SkImage | null>(null);
    // Stores the most recent pending toggle request when animation is in progress
    const pendingAnimationRef = useRef<{
      touchX?: number;
      touchY?: number;
    } | null>(null);
    // Always points to the latest animateThemeChange closure (for pending execution)
    const animateFnRef = useRef<(x?: number, y?: number) => Promise<void>>(
      async () => {},
    );

    // Dispose the SkImage GPU texture when the component unmounts
    useEffect(() => {
      return () => {
        overlayRef.current?.dispose();
        overlayRef.current = null;
      };
    }, []);

    const animateThemeChange = async <T extends number, U extends number>(
      touchX?: T,
      touchY?: U,
    ): Promise<void> => {
      // Reduce motion: skip animation entirely, switch theme instantly
      if (getStoredReduceMotion()) {
        const newTheme: ThemeMode =
          theme === ThemeMode.Dark ? ThemeMode.Light : ThemeMode.Dark;
        onThemeChange(newTheme);
        return;
      }

      if (isAnimatingRef.current) {
        // Queue the most recent request — only the latest is kept
        pendingAnimationRef.current = { touchX, touchY };
        return;
      }

      isAnimatingRef.current = true;
      onAnimationStart?.();

      const centerX = touchX ?? SCREEN_WIDTH / 2;
      const centerY = touchY ?? SCREEN_HEIGHT / 2;

      circleCenterX.value = centerX;
      circleCenterY.value = centerY;

      if (viewRef.current) {
        const snapshot = await makeImageFromView<View>(viewRef);
        // Dispose the previous GPU texture before capturing a new one
        overlayRef.current?.dispose();
        overlayRef.current = snapshot;
        setOverlay(snapshot);
      }

      await wait<number>(switchDelay);

      const newTheme: ThemeMode =
        theme === ThemeMode.Dark ? ThemeMode.Light : ThemeMode.Dark;
      onThemeChange(newTheme);

      const easingFn = getEasingFunction(easing);
      const animationTypeValue =
        typeof animationType === 'string' ? animationType : animationType;

      switch (animationTypeValue) {
        case AnimationType.Circular:
        case 'circular': {
          const maxRadius = getMaxRadius(
            centerX,
            centerY,
            SCREEN_WIDTH,
            SCREEN_HEIGHT,
          );
          circleRadius.value = withTiming(maxRadius, {
            duration: animationDuration,
            easing: easingFn,
          });
          break;
        }

        case AnimationType.CircularInverted:
        case 'circularInverted': {
          const maxRadiusInverted = getMaxRadius(
            centerX,
            centerY,
            SCREEN_WIDTH,
            SCREEN_HEIGHT,
          );
          circleRadius.value = maxRadiusInverted;
          circleRadius.value = withTiming(0, {
            duration: animationDuration,
            easing: easingFn,
          });
          break;
        }

        case AnimationType.Wipe:
        case 'wipe':
          wipePosition.value = withTiming(SCREEN_WIDTH, {
            duration: animationDuration,
            easing: easingFn,
          });
          break;

        case AnimationType.WipeRight:
        case 'wipeRight':
          wipePosition.value = SCREEN_WIDTH;
          wipePosition.value = withTiming(0, {
            duration: animationDuration,
            easing: easingFn,
          });
          break;

        case AnimationType.WipeDown:
        case 'wipeDown':
          wipePosition.value = withTiming(SCREEN_HEIGHT, {
            duration: animationDuration,
            easing: easingFn,
          });
          break;

        case AnimationType.WipeUp:
        case 'wipeUp':
          wipePosition.value = SCREEN_HEIGHT;
          wipePosition.value = withTiming(0, {
            duration: animationDuration,
            easing: easingFn,
          });
          break;

        default:
          wipePosition.value = withTiming(SCREEN_WIDTH, {
            duration: animationDuration,
            easing: easingFn,
          });
      }

      await wait(animationDuration);

      // Clear state first so React schedules re-render (Canvas stops using the image)
      const imageToDispose = overlayRef.current;
      overlayRef.current = null;
      setOverlay(null);
      onAnimationComplete?.();

      // One frame: let React commit the null overlay before releasing the GPU texture.
      // This ensures Skia's ref-count for the texture drops to zero cleanly.
      await wait(16);
      imageToDispose?.dispose();
      circleRadius.value = 0;
      wipePosition.value = 0;

      // Unlock only after full cleanup so any pending animation starts clean
      isAnimatingRef.current = false;

      // Execute the queued toggle if one arrived while we were animating
      const pending = pendingAnimationRef.current;
      if (pending !== null) {
        pendingAnimationRef.current = null;
        // Use animateFnRef so we always call the freshest closure (latest `theme` prop)
        await animateFnRef.current(pending.touchX, pending.touchY);
      }
    };

    // Keep the ref current after every render so pending-queue execution uses the latest closure
    useLayoutEffect(() => {
      animateFnRef.current = animateThemeChange;
    });

    useImperativeHandle(ref, () => ({
      animate: animateThemeChange,
    }));

    const renderMask = () => {
      const animationTypeValue = animationType as string;

      switch (animationTypeValue) {
        case AnimationType.Circular:
        case 'circular':
          return (
            <Group>
              <Rect height={SCREEN_HEIGHT} width={SCREEN_WIDTH} color="white" />
              <Circle
                cx={circleCenterX}
                cy={circleCenterY}
                r={circleRadius}
                color="black"
              />
            </Group>
          );

        case AnimationType.CircularInverted:
        case 'circularInverted':
          return (
            <Group>
              <Circle
                cx={circleCenterX}
                cy={circleCenterY}
                r={circleRadius}
                color="white"
              />
            </Group>
          );

        case AnimationType.Wipe:
        case 'wipe':
          return (
            <Group>
              <Rect height={SCREEN_HEIGHT} width={SCREEN_WIDTH} color="white" />
              <Rect height={SCREEN_HEIGHT} width={wipePosition} color="black" />
            </Group>
          );

        case AnimationType.WipeRight:
        case 'wipeRight':
          return (
            <Group>
              <Rect height={SCREEN_HEIGHT} width={SCREEN_WIDTH} color="white" />
              <Rect
                x={wipePosition}
                height={SCREEN_HEIGHT}
                width={SCREEN_WIDTH}
                color="black"
              />
            </Group>
          );

        case AnimationType.WipeDown:
        case 'wipeDown':
          return (
            <Group>
              <Rect height={SCREEN_HEIGHT} width={SCREEN_WIDTH} color="white" />
              <Rect height={wipePosition} width={SCREEN_WIDTH} color="black" />
            </Group>
          );

        case AnimationType.WipeUp:
        case 'wipeUp':
          return (
            <Group>
              <Rect height={SCREEN_HEIGHT} width={SCREEN_WIDTH} color="white" />
              <Rect
                y={wipePosition}
                height={SCREEN_HEIGHT}
                width={SCREEN_WIDTH}
                color="black"
              />
            </Group>
          );

        default:
          return (
            <Group>
              <Rect height={SCREEN_HEIGHT} width={SCREEN_WIDTH} color="white" />
              <Rect height={SCREEN_HEIGHT} width={wipePosition} color="black" />
            </Group>
          );
      }
    };

    return (
      <View style={[styles.container, style]} ref={viewRef} collapsable={false}>
        {children}

        {/* Canvas stays mounted permanently — GPU surface is allocated once and reused.
            Skia children are conditional so renderMask() is never called when idle. */}
        <Canvas style={StyleSheet.absoluteFillObject} pointerEvents="none">
          {overlay ? (
            <Mask mode="luminance" mask={renderMask()}>
              <Image
                image={overlay}
                x={0}
                y={0}
                width={overlay.width() / pd}
                height={overlay.height() / pd}
              />
            </Mask>
          ) : null}
        </Canvas>
      </View>
    );
  },
);
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
