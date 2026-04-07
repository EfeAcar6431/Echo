import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { SearchBar } from '../../components/search/SearchBar';
import { TrendingTopics } from '../../components/search/TrendingTopics';
import { SearchResults } from '../../components/search/SearchResults';
import { VideoGrid } from '../../components/profile/VideoGrid';
import { MOCK_VIDEOS } from '../../constants/mockData';
import { Text } from 'react-native';

export default function DiscoverScreen() {
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const trendingVideos = MOCK_VIDEOS.slice(0, 8);

  return (
    <View style={[styles.container, { paddingTop: insets.top + 8 }]}>
      <View style={styles.searchContainer}>
        <SearchBar
          value={searchQuery}
          onChangeText={(text) => {
            setSearchQuery(text);
            setIsSearching(text.length > 0);
          }}
          onFocus={() => setIsSearching(true)}
          onClear={() => {
            setSearchQuery('');
            setIsSearching(false);
          }}
        />
      </View>

      {isSearching && searchQuery.length > 0 ? (
        <SearchResults query={searchQuery} />
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          <TrendingTopics />

          <View style={styles.suggestedSection}>
            <Text style={styles.sectionTitle}>Suggested</Text>
          </View>
          <VideoGrid videos={trendingVideos} />
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  searchContainer: {
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.md,
  },
  suggestedSection: {
    paddingHorizontal: Layout.spacing.lg,
    paddingTop: Layout.spacing.xl,
    paddingBottom: Layout.spacing.md,
  },
  sectionTitle: {
    color: Colors.text,
    fontSize: Layout.fontSize.lg,
    fontWeight: '700',
  },
});
