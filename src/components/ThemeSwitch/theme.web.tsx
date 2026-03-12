import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { getStoredReduceMotion } from '../../store/themePreferences';
import { DEFAULT_ANIMATION_DURATION, DEFAULT_SWITCH_DELAY } from './conf';
import {
  ThemeMode,
  type ThemeSwitcherProps,
  type ThemeSwitcherRef,
} from './types';

const wait = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

/**
 * Web fallback for ThemeSwitcher. Skia (CanvasKit) is not reliably available on web,
 * so we use a crossfade animation instead of the Skia-based transition.
 */
export const ThemeSwitcher = forwardRef<ThemeSwitcherRef, ThemeSwitcherProps>(
  (
    {
      theme,
      onThemeChange,
      children,
      animationDuration = DEFAULT_ANIMATION_DURATION,
      switchDelay = DEFAULT_SWITCH_DELAY,
      onAnimationStart,
      onAnimationComplete,
      style,
    },
    ref,
  ) => {
    const opacity = useSharedValue(1);
    const isAnimatingRef = useRef(false);
    const pendingRef = useRef<{ touchX?: number; touchY?: number } | null>(
      null,
    );
    const animateFnRef = useRef<(x?: number, y?: number) => Promise<void>>(
      async () => {},
    );

    const animatedStyle = useAnimatedStyle(() => ({
      opacity: opacity.value,
    }));

    const animateThemeChange = async (
      _touchX?: number,
      _touchY?: number,
    ): Promise<void> => {
      // Reduce motion: skip animation entirely, switch theme instantly
      if (getStoredReduceMotion()) {
        const newTheme: ThemeMode =
          theme === ThemeMode.Dark ? ThemeMode.Light : ThemeMode.Dark;
        onThemeChange(newTheme);
        return;
      }

      if (isAnimatingRef.current) {
        pendingRef.current = { touchX: _touchX, touchY: _touchY };
        return;
      }

      isAnimatingRef.current = true;
      onAnimationStart?.();

      await wait(switchDelay);

      const halfDuration = animationDuration / 2;

      // Fade out (Reanimated shared values are mutable refs)
      // eslint-disable-next-line react-hooks/immutability -- Reanimated shared value
      opacity.value = withTiming(0, { duration: halfDuration });
      await wait(halfDuration);

      const newTheme: ThemeMode =
        theme === ThemeMode.Dark ? ThemeMode.Light : ThemeMode.Dark;
      onThemeChange(newTheme);

      // Fade in
      opacity.value = withTiming(1, { duration: halfDuration });
      await wait(halfDuration);

      onAnimationComplete?.();
      isAnimatingRef.current = false;

      const pending = pendingRef.current;
      pendingRef.current = null;
      if (pending !== null) {
        await animateFnRef.current(pending.touchX, pending.touchY);
      }
    };

    animateFnRef.current = animateThemeChange;

    useImperativeHandle(ref, () => ({
      animate: animateThemeChange,
    }));

    return (
      <View style={[styles.container, style]}>
        <Animated.View style={[styles.fill, animatedStyle]}>
          {children}
        </Animated.View>
      </View>
    );
  },
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  fill: {
    flex: 1,
  },
});
