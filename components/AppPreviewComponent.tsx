import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { Smartphone, Zap, LayoutGrid as Layout } from 'lucide-react-native';
import { WebView } from 'react-native-webview';

interface AppPreview {
  type: string;
  title: string;
  description: string;
  features: string[];
  colors: {
    primary: string;
    secondary: string;
    background: string;
  };
  screens: {
    name: string;
    description: string;
  }[];
  // добавляем html для превью
  html?: string;
}

interface AppPreviewComponentProps {
  preview: AppPreview;
}

export default function AppPreviewComponent({ preview }: { preview: string; }) {

  console.log(11111, preview)

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Smartphone size={20} color="#3B82F6" />
        <Text style={styles.headerTitle}>App Preview</Text>
      </View>

      <View style={styles.content}>
        {/* <View style={styles.titleContainer}>
          <Text style={styles.appTitle}>{preview.title}</Text>
          <View style={styles.typeBadge}>
            <Text style={styles.typeText}>{preview.type}</Text>
          </View>
        </View> */}

        {/* <Text style={styles.description}>{preview.description}</Text> */}

        {/* палитра цветов */}
        <View style={styles.colorPalette}>
          <Text style={styles.sectionLabel}>Color Scheme</Text>
          <View style={styles.colorRow}>
            <View style={styles.colorItem}>
              {/* <View style={[styles.colorCircle, { backgroundColor: preview.colors.primary }]} /> */}
              <Text style={styles.colorLabel}>Primary</Text>
            </View>
            <View style={styles.colorItem}>
              {/* <View style={[styles.colorCircle, { backgroundColor: preview.colors.secondary }]} /> */}
              <Text style={styles.colorLabel}>Secondary</Text>
            </View>
            <View style={styles.colorItem}>
              {/* <View style={[styles.colorCircle, { backgroundColor: preview.colors.background }]} /> */}
              <Text style={styles.colorLabel}>Background</Text>
            </View>
          </View>
        </View>

        {/* список фич */}
        {/* <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Zap size={16} color="#6B7280" />
            <Text style={styles.sectionLabel}>Key Features</Text>
          </View>
          <View style={styles.featuresList}>
            {preview.features.map((feature, index) => (
              <View key={index} style={styles.featureItem}>
                <View style={styles.featureDot} />
                <Text style={styles.featureText}>{feature}</Text>
              </View>
            ))}
          </View>
        </View> */}

        {/* экраны */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Layout size={16} color="#6B7280" />
            <Text style={styles.sectionLabel}>Main Screens</Text>
          </View>
          {/* <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.screensScroll}>
            {preview.screens.map((screen, index) => (
              <View
                key={index}
                style={[styles.screenCard, { borderTopColor: preview.colors.primary }]}
              >
                <View style={[styles.screenHeader, { backgroundColor: preview.colors.primary }]}>
                  <View style={styles.screenNotch} />
                </View>
                <View style={styles.screenContent}>
                  <Text style={styles.screenName}>{screen.name}</Text>
                  <Text style={styles.screenDescription}>{screen.description}</Text>
                </View>
              </View>
            ))}
          </ScrollView> */}
        </View>

        {/* превью в телефоне */}
        <View style={styles.mockupContainer}>
          <Text style={styles.sectionLabel}>Device Preview</Text>
          <View style={styles.phoneMockup}>
            <View style={styles.phoneScreen}>
              {/* вместо статического текста → WebView */}
              <View style={styles.container}>
                <iframe
                width={500}
                height={800}
                  srcDoc={preview}
                  style={{
                    width: '100%',
                    height: '100%',
                    border: 'none',
                    borderRadius: 12,
                  }}
                  title="Website Preview"
                />
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 16,
    backgroundColor: '#F9FAFB',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  content: {
    padding: 16,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  appTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
  },
  typeBadge: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  typeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#3B82F6',
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
    marginBottom: 20,
  },
  colorPalette: {
    marginBottom: 20,
  },
  colorRow: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 8,
  },
  colorItem: {
    alignItems: 'center',
    gap: 6,
  },
  colorCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  colorLabel: {
    fontSize: 11,
    color: '#6B7280',
  },
  section: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 12,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
  },
  featuresList: {
    gap: 8,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  featureDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#3B82F6',
  },
  featureText: {
    fontSize: 14,
    color: '#4B5563',
  },
  screensScroll: {
    marginHorizontal: -4,
  },
  screenCard: {
    width: 140,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderTopWidth: 3,
    overflow: 'hidden',
  },
  screenHeader: {
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  screenNotch: {
    width: 40,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 2,
  },
  screenContent: {
    padding: 12,
  },
  screenName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  screenDescription: {
    fontSize: 11,
    color: '#6B7280',
    lineHeight: 15,
  },
  mockupContainer: {
    marginTop: 8,
  },
  phoneMockup: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  phoneScreen: {
    width: 200,
    height: 400,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 8,
    borderColor: '#1F2937',
    overflow: 'hidden',
  },
});
