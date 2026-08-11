import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { theme } from '../theme/theme';
import type { RootTabParamList } from '../../App';

type Props = BottomTabScreenProps<RootTabParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.eyebrow}>3D-PRINTED RECOVERY FOOTWEAR</Text>
      <Text style={styles.title}>
        Printed to your feet.{'\n'}
        <Text style={styles.titleAccent}>Not assembled in a factory.</Text>
      </Text>
      <Text style={styles.body}>
        Wov3 makes 3D-printed recovery footwear — open-cell TPU lattice shoes and custom insoles
        printed to your feet. Two core pieces cover everyday recovery (WV-1) and acupressure
        downtime (WV-3), plus scan-to-print custom insoles.
      </Text>

      <TouchableOpacity style={styles.primaryBtn} onPress={() => navigation.navigate('Shop')}>
        <Text style={styles.primaryBtnText}>Shop the collection →</Text>
      </TouchableOpacity>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>This is a skeleton app</Text>
        <Text style={styles.cardBody}>
          Navigation, theming, the shared /api/chat backend, and demo auth are wired up. Product
          data, images, and real Shopify checkout still need to be connected once store
          credentials are available.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  content: { padding: theme.spacing(5), paddingTop: theme.spacing(8), gap: theme.spacing(5) },
  eyebrow: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1.5,
    color: theme.colors.fgMute,
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    letterSpacing: -0.5,
    color: theme.colors.fg,
    lineHeight: 38,
  },
  titleAccent: { color: theme.colors.accent, fontWeight: '500' },
  body: { fontSize: 16, lineHeight: 23, color: theme.colors.fgMute },
  primaryBtn: {
    backgroundColor: theme.colors.accent,
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: theme.radius.pill,
    alignSelf: 'flex-start',
  },
  primaryBtnText: { color: '#fff', fontWeight: '600', fontSize: 15 },
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing(4),
    gap: theme.spacing(2),
  },
  cardTitle: { fontWeight: '700', fontSize: 15, color: theme.colors.fg },
  cardBody: { fontSize: 14, lineHeight: 20, color: theme.colors.fgMute },
});
