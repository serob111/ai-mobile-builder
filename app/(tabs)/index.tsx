import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Image, Alert, Platform } from 'react-native';
import { Globe, Download } from 'lucide-react-native';
import WebViewComponent from '@/components/WebViewComponent';
import { useUrlPreview } from '@/hooks/useUrlPreview';

export default function WebAppsTab() {
  const [url, setUrl] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState('');
  const { preview, loading, error, fetchPreview } = useUrlPreview();

  const handleSubmit = async () => {
    if (!url.trim()) {
      Alert.alert('Error', 'Please enter a valid URL');
      return;
    }

    let formattedUrl = url.trim();
    if (!formattedUrl.startsWith('http://') && !formattedUrl.startsWith('https://')) {
      formattedUrl = 'https://' + formattedUrl;
    }

    setSubmittedUrl(formattedUrl);
    await fetchPreview(formattedUrl);
  };

  const handleGenerateAPK = () => {
    if (Platform.OS === 'web') {
      Alert.alert(
        'Generate APK',
        'APK generation is available when building the app natively. Export the project and build with EAS Build or Android Studio.',
        [{ text: 'OK' }]
      );
    } else {
      Alert.alert(
        'Generate APK',
        `This would package ${submittedUrl} into a standalone APK. To implement:\n\n1. Set up EAS Build\n2. Configure app.json with the URL\n3. Run: eas build --platform android`,
        [{ text: 'OK' }]
      );
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Web to App</Text>
        <Text style={styles.subtitle}>Turn any website into a mobile app</Text>
      </View>

      <View style={styles.inputContainer}>
        <View style={styles.inputWrapper}>
          <Globe size={20} color="#9CA3AF" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Enter website URL (e.g., example.com)"
            value={url}
            onChangeText={setUrl}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="url"
            returnKeyType="go"
            onSubmitEditing={handleSubmit}
          />
        </View>
        <TouchableOpacity
          style={styles.loadButton}
          onPress={handleSubmit}
          disabled={loading}
        >
          <Text style={styles.loadButtonText}>
            {loading ? 'Loading...' : 'Load'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {preview && (
          <>
            <View style={styles.previewCard}>
              <View style={styles.previewHeader}>
                {preview.favicon && (
                  <Image
                    source={{ uri: preview.favicon }}
                    style={styles.favicon}
                  />
                )}
                <View style={styles.previewTextContainer}>
                  <Text style={styles.previewTitle} numberOfLines={2}>
                    {preview.title || 'Website Preview'}
                  </Text>
                  {preview.description && (
                    <Text style={styles.previewDescription} numberOfLines={3}>
                      {preview.description}
                    </Text>
                  )}
                </View>
              </View>

              {preview.image && (
                <Image
                  source={{ uri: preview.image }}
                  style={styles.previewImage}
                  resizeMode="cover"
                />
              )}

              <TouchableOpacity
                style={styles.generateButton}
                onPress={handleGenerateAPK}
              >
                <Download size={20} color="#FFFFFF" />
                <Text style={styles.generateButtonText}>Generate APK</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.webviewContainer}>
              <Text style={styles.webviewLabel}>Live Preview</Text>
              <WebViewComponent url={submittedUrl} />
            </View>
          </>
        )}

        {!submittedUrl && !loading && (
          <View style={styles.emptyState}>
            <Globe size={64} color="#D1D5DB" />
            <Text style={styles.emptyStateText}>
              Enter a URL above to get started
            </Text>
            <Text style={styles.emptyStateSubtext}>
              Preview any website and package it as a mobile app
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#FFFFFF',
    gap: 12,
  },
  inputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    paddingHorizontal: 12,
  },
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    height: 48,
    fontSize: 16,
    color: '#111827',
  },
  loadButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 80,
  },
  loadButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  errorContainer: {
    margin: 16,
    padding: 16,
    backgroundColor: '#FEE2E2',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FCA5A5',
  },
  errorText: {
    color: '#991B1B',
    fontSize: 14,
  },
  previewCard: {
    margin: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  previewHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  favicon: {
    width: 48,
    height: 48,
    borderRadius: 8,
    marginRight: 12,
  },
  previewTextContainer: {
    flex: 1,
  },
  previewTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  previewDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  previewImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 16,
  },
  generateButton: {
    flexDirection: 'row',
    backgroundColor: '#10B981',
    borderRadius: 12,
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  generateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  webviewContainer: {
    margin: 16,
    marginTop: 0,
  },
  webviewLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 80,
    paddingHorizontal: 40,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    marginTop: 16,
    textAlign: 'center',
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#9CA3AF',
    marginTop: 8,
    textAlign: 'center',
  },
});
