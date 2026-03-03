import React from 'react';
import { Text, type TextProps } from 'react-native';
import { StyleSheet, type UnistylesVariants } from 'react-native-unistyles';

export type ThemedTextProps = TextProps &
  UnistylesVariants<typeof styles> & {
    type?:
      | 'title'
      | 'heading'
      | 'subtitle'
      | 'body'
      | 'caption'
      | 'label'
      | 'link'
      | 'button';
    bold?: boolean;
    dimmed?: boolean;
  };

export function ThemedText({
  style,
  type,
  bold,
  dimmed,
  ...rest
}: ThemedTextProps): React.JSX.Element {
  styles.useVariants({ type, bold, dimmed });

  return <Text style={[styles.text, style]} {...rest} />;
}

const styles = StyleSheet.create((theme, rt) => ({
  text: {
    textAlign: 'left',
    writingDirection: rt.rtl ? 'rtl' : 'ltr',
    variants: {
      type: {
        title: {
          fontSize: 24,
          fontWeight: '700',
          color: theme.colors.text.primary,
        },
        heading: {
          fontSize: 18,
          fontWeight: '700',
          color: theme.colors.text.primary,
        },
        subtitle: {
          fontSize: 14,
          color: theme.colors.text.primary,
          opacity: 0.7,
        },
        body: {
          fontSize: 16,
          lineHeight: 24,
          color: theme.colors.text.primary,
        },
        caption: {
          fontSize: 12,
          color: theme.colors.text.primary,
          opacity: 0.7,
        },
        label: {
          fontSize: 12,
          fontWeight: '600',
          textTransform: 'uppercase',
          letterSpacing: 1,
          color: theme.colors.text.primary,
          opacity: 0.7,
        },
        link: {
          fontSize: 14,
          fontWeight: '600',
          color: theme.colors.text.primary,
        },
        button: {
          color: '#ffffff',
          fontWeight: '600',
          fontSize: 14,
        },
        default: {
          fontSize: 16,
          lineHeight: 24,
          color: theme.colors.text.primary,
        },
      },
      bold: {
        true: {
          fontWeight: '700',
        },
      },
      dimmed: {
        true: {
          opacity: 0.7,
        },
      },
    },
  },
}));
