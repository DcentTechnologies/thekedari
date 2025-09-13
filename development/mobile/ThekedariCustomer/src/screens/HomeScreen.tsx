/**
 * Thekedari Customer App - Home Screen
 * Main dashboard with service discovery and quick actions
 * 
 * @format
 */

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';

// Thekedari Brand Colors
const colors = {
  primary: {
    50: '#f0fdf4',
    500: '#10b981', // Main Thekedari emerald green
    600: '#059669',
    700: '#047857',
  },
  secondary: {
    500: '#3b82f6', // Professional blue
    600: '#2563eb',
  },
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    600: '#4b5563',
    700: '#374151',
    900: '#111827',
  },
  white: '#ffffff',
  red: {
    500: '#ef4444',
    600: '#dc2626',
  },
};

// Service Categories Data
const serviceCategories = [
  {
    id: 'plumber',
    icon: '🔧',
    name: 'Plumber',
    description: 'Pipe repairs, bathroom fitting',
    availableWorkers: 45,
    avgPrice: '₹500-1200',
    responseTime: '30 min',
    demand: 'High',
  },
  {
    id: 'electrician',
    icon: '⚡',
    name: 'Electrician',
    description: 'Wiring, appliance installation',
    availableWorkers: 32,
    avgPrice: '₹300-800',
    responseTime: '45 min',
    demand: 'Medium',
  },
  {
    id: 'mason',
    icon: '🧱',
    name: 'Mason',
    description: 'Construction, repair work',
    availableWorkers: 28,
    avgPrice: '₹400-1000',
    responseTime: '1 hour',
    demand: 'Medium',
  },
  {
    id: 'carpenter',
    icon: '🔨',
    name: 'Carpenter',
    description: 'Furniture, woodwork',
    availableWorkers: 19,
    avgPrice: '₹600-1500',
    responseTime: '2 hours',
    demand: 'Low',
  },
];

// Recent Bookings Data
const recentBookings = [
  {
    id: '1',
    service: 'Plumber',
    status: 'Completed',
    date: '2 days ago',
    worker: 'Rajesh Kumar',
    rating: 5,
  },
  {
    id: '2',
    service: 'Electrician',
    status: 'Completed',
    date: '1 week ago',
    worker: 'Amit Singh',
    rating: 4,
  },
];

const HomeScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.locationSection}>
            <Text style={styles.locationIcon}>📍</Text>
            <View>
              <Text style={styles.locationLabel}>Current Location</Text>
              <Text style={styles.locationText}>Mumbai, Maharashtra</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.profileButton}>
            <Text style={styles.profileIcon}>👤</Text>
          </TouchableOpacity>
        </View>

        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Text style={styles.welcomeText}>🌟 Welcome, Rajesh!</Text>
          <Text style={styles.heroSubtext}>10,000+ jobs completed successfully</Text>
          <View style={styles.trustIndicators}>
            <View style={styles.trustBadge}>
              <Text style={styles.trustIcon}>✓</Text>
              <Text style={styles.trustText}>Verified Workers</Text>
            </View>
            <View style={styles.trustBadge}>
              <Text style={styles.trustIcon}>⭐</Text>
              <Text style={styles.trustText}>4.8 Avg Rating</Text>
            </View>
          </View>
        </View>

        {/* Service Categories Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What do you need help with?</Text>
          <View style={styles.serviceGrid}>
            {serviceCategories.map((service) => (
              <TouchableOpacity key={service.id} style={styles.serviceCard} activeOpacity={0.8}>
                <View style={styles.serviceIconContainer}>
                  <Text style={styles.serviceIcon}>{service.icon}</Text>
                </View>
                <Text style={styles.serviceName}>{service.name}</Text>
                <Text style={styles.serviceDescription}>{service.description}</Text>
                <View style={styles.serviceFooter}>
                  <View style={styles.availabilityIndicator}>
                    <View style={styles.greenDot} />
                    <Text style={styles.availabilityText}>{service.availableWorkers} available</Text>
                  </View>
                  <Text style={styles.priceText}>{service.avgPrice}</Text>
                </View>
                <View style={styles.demandBadge}>
                  <Text style={styles.demandText}>{service.demand} Demand</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recent Bookings */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Bookings</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All →</Text>
            </TouchableOpacity>
          </View>
          {recentBookings.map((booking) => (
            <View key={booking.id} style={styles.bookingCard}>
              <View style={styles.bookingHeader}>
                <Text style={styles.bookingService}>{booking.service}</Text>
                <View style={styles.statusBadge}>
                  <Text style={styles.statusText}>{booking.status}</Text>
                </View>
              </View>
              <Text style={styles.bookingWorker}>Worker: {booking.worker}</Text>
              <View style={styles.bookingFooter}>
                <Text style={styles.bookingDate}>{booking.date}</Text>
                <View style={styles.ratingContainer}>
                  <Text style={styles.ratingStars}>
                    {'⭐'.repeat(booking.rating)}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity style={styles.emergencyButton} activeOpacity={0.8}>
              <Text style={styles.emergencyIcon}>🆘</Text>
              <Text style={styles.emergencyText}>Emergency</Text>
              <Text style={styles.emergencySubtext}>24/7 Support</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.repeatButton} activeOpacity={0.8}>
              <Text style={styles.repeatIcon}>🔄</Text>
              <Text style={styles.repeatText}>Repeat</Text>
              <Text style={styles.repeatSubtext}>Last Service</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray[50],
  },
  scrollView: {
    flex: 1,
  },
  
  // Header Styles
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[200],
  },
  locationSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  locationLabel: {
    fontSize: 12,
    color: colors.gray[600],
  },
  locationText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.gray[900],
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.gray[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileIcon: {
    fontSize: 20,
  },

  // Hero Section Styles
  heroSection: {
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingVertical: 24,
    marginBottom: 8,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.gray[900],
    marginBottom: 4,
  },
  heroSubtext: {
    fontSize: 16,
    color: colors.gray[600],
    marginBottom: 16,
  },
  trustIndicators: {
    flexDirection: 'row',
    gap: 16,
  },
  trustBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary[50],
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  trustIcon: {
    fontSize: 14,
    marginRight: 4,
  },
  trustText: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.primary[700],
  },

  // Section Styles
  section: {
    backgroundColor: colors.white,
    marginBottom: 8,
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.gray[900],
    marginBottom: 16,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.primary[600],
  },

  // Service Grid Styles
  serviceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  serviceCard: {
    width: '48%',
    backgroundColor: colors.gray[50],
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.gray[200],
  },
  serviceIconContainer: {
    width: 48,
    height: 48,
    backgroundColor: colors.primary[50],
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  serviceIcon: {
    fontSize: 24,
  },
  serviceName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.gray[900],
    marginBottom: 4,
  },
  serviceDescription: {
    fontSize: 12,
    color: colors.gray[600],
    marginBottom: 12,
  },
  serviceFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  availabilityIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  greenDot: {
    width: 6,
    height: 6,
    backgroundColor: '#22c55e',
    borderRadius: 3,
    marginRight: 4,
  },
  availabilityText: {
    fontSize: 10,
    color: colors.gray[600],
  },
  priceText: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.primary[600],
  },
  demandBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.secondary[500],
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  demandText: {
    fontSize: 10,
    fontWeight: '500',
    color: colors.white,
  },

  // Booking Card Styles
  bookingCard: {
    backgroundColor: colors.gray[50],
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.gray[200],
  },
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  bookingService: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.gray[900],
  },
  statusBadge: {
    backgroundColor: colors.primary[500],
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '500',
    color: colors.white,
  },
  bookingWorker: {
    fontSize: 12,
    color: colors.gray[600],
    marginBottom: 8,
  },
  bookingFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bookingDate: {
    fontSize: 12,
    color: colors.gray[600],
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingStars: {
    fontSize: 12,
  },

  // Quick Actions Styles
  quickActions: {
    flexDirection: 'row',
    gap: 12,
  },
  emergencyButton: {
    flex: 1,
    backgroundColor: colors.red[500],
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  emergencyIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  emergencyText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.white,
    marginBottom: 2,
  },
  emergencySubtext: {
    fontSize: 10,
    color: colors.white,
    opacity: 0.8,
  },
  repeatButton: {
    flex: 1,
    backgroundColor: colors.secondary[500],
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  repeatIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  repeatText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.white,
    marginBottom: 2,
  },
  repeatSubtext: {
    fontSize: 10,
    color: colors.white,
    opacity: 0.8,
  },

  // Bottom Spacing
  bottomSpacing: {
    height: 32,
  },
});

export default HomeScreen;
