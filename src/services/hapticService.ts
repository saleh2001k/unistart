/**
 * Haptic Feedback Service
 *
 * Provides a centralized haptic feedback utility for consistent user experience.
 * Wraps expo-haptics with semantic methods for common use cases.
 */

import * as Haptics from 'expo-haptics';

/**
 * Haptic feedback type constants
 */
export const HapticType = {
  // Selection feedback - for UI element selection
  SELECTION: 'selection',

  // Impact feedback - for button presses, interactions
  LIGHT: 'light',
  MEDIUM: 'medium',
  HEAVY: 'heavy',
  RIGID: 'rigid',
  SOFT: 'soft',

  // Notification feedback - for alerts, errors, successes
  SUCCESS: 'success',
  WARNING: 'warning',
  ERROR: 'error',

  // System feedback
  CLICK: 'light', // Alias for light impact
} as const;

export type HapticTypeValue = (typeof HapticType)[keyof typeof HapticType];

/**
 * Haptic Service Class
 * Provides semantic methods for different types of haptic feedback
 */
class HapticService {
  /**
   * Trigger selection haptic feedback
   * Use when user selects an item from a list
   */
  selection(): void {
    try {
      Haptics.selectionAsync();
    } catch (error) {
      // Silently fail if haptics are not available
      // This ensures the app continues to work on devices without haptic support
      if (__DEV__) {
        // eslint-disable-next-line no-console
        console.warn(
          '[HapticService] Failed to trigger selection haptic:',
          error,
        );
      }
    }
  }

  /**
   * Trigger impact haptic feedback
   * @param style - The style of impact feedback (light, medium, heavy, rigid, soft)
   */
  impact(
    style: Haptics.ImpactFeedbackStyle = Haptics.ImpactFeedbackStyle.Medium,
  ): void {
    try {
      Haptics.impactAsync(style);
    } catch (error) {
      if (__DEV__) {
        // eslint-disable-next-line no-console
        console.warn('[HapticService] Failed to trigger impact haptic:', error);
      }
    }
  }

  /**
   * Trigger notification haptic feedback
   * @param type - The type of notification feedback (success, warning, error)
   */
  notification(type: Haptics.NotificationFeedbackType): void {
    try {
      Haptics.notificationAsync(type);
    } catch (error) {
      if (__DEV__) {
        // eslint-disable-next-line no-console
        console.warn(
          '[HapticService] Failed to trigger notification haptic:',
          error,
        );
      }
    }
  }

  /**
   * Light impact - Use for subtle interactions like button taps
   */
  light(): void {
    this.impact(Haptics.ImpactFeedbackStyle.Light);
  }

  /**
   * Medium impact - Use for standard button presses and interactions
   */
  medium(): void {
    this.impact(Haptics.ImpactFeedbackStyle.Medium);
  }

  /**
   * Heavy impact - Use for important actions or confirmations
   */
  heavy(): void {
    this.impact(Haptics.ImpactFeedbackStyle.Heavy);
  }

  /**
   * Rigid impact - Use for rigid UI elements
   */
  rigid(): void {
    this.impact(Haptics.ImpactFeedbackStyle.Rigid);
  }

  /**
   * Soft impact - Use for soft UI elements
   */
  soft(): void {
    this.impact(Haptics.ImpactFeedbackStyle.Soft);
  }

  /**
   * Success feedback - Use when an action completes successfully
   */
  success(): void {
    this.notification(Haptics.NotificationFeedbackType.Success);
  }

  /**
   * Warning feedback - Use for warnings or important notices
   */
  warning(): void {
    this.notification(Haptics.NotificationFeedbackType.Warning);
  }

  /**
   * Error feedback - Use when an error occurs
   */
  error(): void {
    this.notification(Haptics.NotificationFeedbackType.Error);
  }

  /**
   * Click feedback - Alias for light impact, use for simple clicks
   */
  click(): void {
    this.light();
  }
}

/**
 * Singleton instance of HapticService
 */
export const hapticService = new HapticService();

/**
 * Convenience functions for direct usage
 */
export const triggerHapticSelection = () => hapticService.selection();
export const triggerHapticImpact = (style: Haptics.ImpactFeedbackStyle) =>
  hapticService.impact(style);
export const triggerHapticNotification = (
  type: Haptics.NotificationFeedbackType,
) => hapticService.notification(type);
export const hapticSelection = () => hapticService.selection();
export const hapticLight = () => hapticService.light();
export const hapticMedium = () => hapticService.medium();
export const hapticHeavy = () => hapticService.heavy();
export const hapticRigid = () => hapticService.rigid();
export const hapticSoft = () => hapticService.soft();
export const hapticSuccess = () => hapticService.success();
export const hapticWarning = () => hapticService.warning();
export const hapticError = () => hapticService.error();
export const hapticClick = () => hapticService.click();
