import { Children, Fragment, type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radius } from '../../theme';

interface Props {
  children: ReactNode;
  /** Draw a hairline between direct children (list card). */
  divided?: boolean;
  style?: StyleProp<ViewStyle>;
}

/** White rounded container with a border – used for lists on the home screen. */
export function Card({ children, divided, style }: Props) {
  const items = Children.toArray(children);
  return (
    <View style={[styles.card, style]}>
      {divided
        ? items.map((child, i) => (
            <Fragment key={i}>
              {i > 0 && <View style={styles.divider} />}
              {child}
            </Fragment>
          ))
        : children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: colors.border },
});
