/**
 * Thekedari Customer App - Design System Demo (Simplified)
 * On-demand skilled worker booking platform
 *
 * @format
 */

import React from 'react';
import { 
  StatusBar, 
  useColorScheme, 
  View, 
  ScrollView, 
  Text, 
  TouchableOpacity,
  StyleSheet 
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
    600: '#4b5563',
    700: '#374151',
    900: '#111827',
  },
  white: '#ffffff',
};

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <View style={styles.container}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <ScrollView style={styles.scrollContainer} contentContainerStyle={styles.contentContainer}>
        
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Thekedari</Text>
          <Text style={styles.subtitle}>Design System Demo</Text>
        </View>

        {/* Primary Button Demo */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Buttons</Text>
          
          <TouchableOpacity style={styles.primaryButton} activeOpacity={0.8}>
            <Text style={styles.primaryButtonText}>Primary Button</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.secondaryButton} activeOpacity={0.8}>
            <Text style={styles.secondaryButtonText}>Secondary Button</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.outlineButton} activeOpacity={0.8}>
            <Text style={styles.outlineButtonText}>Outline Button</Text>
          </TouchableOpacity>
        </View>

        {/* Service Category Card Demo */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Service Categories</Text>
          
          <View style={styles.categoryCard}>
            <View style={styles.categoryHeader}>
              <View style={styles.categoryIcon}>
                <Text style={styles.categoryIconText}>🔧</Text>
              </View>
              <View style={styles.categoryInfo}>
                <Text style={styles.categoryTitle}>Plumbing</Text>
                <Text style={styles.categoryDescription}>Pipe repair, installation, bathroom fitting</Text>
              </View>
            </View>
            <View style={styles.categoryFooter}>
              <View style={styles.availabilityIndicator}>
                <View style={styles.greenDot} />
                <Text style={styles.availabilityText}>15 workers available</Text>
              </View>
              <Text style={styles.priceText}>From ₹500</Text>
            </View>
          </View>
        </View>

        {/* Worker Bid Card Demo */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Worker Bid (Trust-Focused)</Text>
          
          <View style={styles.workerCard}>
            {/* Worker Header */}
            <View style={styles.workerHeader}>
              <View style={styles.workerAvatar}>
                <Text style={styles.workerAvatarText}>RK</Text>
              </View>
              <View style={styles.workerInfo}>
                <View style={styles.workerNameRow}>
                  <Text style={styles.workerName}>Rajesh Kumar</Text>
                  <View style={styles.verifiedBadge}>
                    <Text style={styles.verifiedText}>✓ Verified</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Trust Indicators */}
            <View style={styles.trustSection}>
              <View style={styles.ratingRow}>
                <Text style={styles.starsText}>⭐⭐⭐⭐⭐</Text>
                <Text style={styles.ratingText}>4.8 (127 reviews)</Text>
              </View>
              <View style={styles.experienceRow}>
                <Text style={styles.experienceText}>🏆 8 years exp</Text>
                <Text style={styles.experienceText}>✅ 234 jobs done</Text>
              </View>
            </View>

            {/* Bid Amount */}
            <View style={styles.bidSection}>
              <Text style={styles.bidAmount}>₹2,500</Text>
              <View style={styles.bidDetails}>
                <Text style={styles.bidDetailText}>⏱️ Available today</Text>
                <Text style={styles.bidDetailText}>📍 2.3 km away</Text>
              </View>
            </View>

            {/* Action Buttons */}
            <View style={styles.actionRow}>
              <TouchableOpacity style={styles.selectButton} activeOpacity={0.8}>
                <Text style={styles.selectButtonText}>Select Worker</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.messageButton} activeOpacity={0.8}>
                <Text style={styles.messageButtonText}>💬</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Price Display Demo */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Transparent Pricing</Text>
          
          <View style={styles.priceDisplay}>
            <View style={styles.mainPrice}>
              <Text style={styles.currency}>₹</Text>
              <Text style={styles.amount}>2,500</Text>
            </View>
            <View style={styles.transparentLabel}>
              <View style={styles.greenDot} />
              <Text style={styles.transparentText}>No hidden fees</Text>
            </View>
            
            <View style={styles.breakdown}>
              <Text style={styles.breakdownTitle}>Price Breakdown:</Text>
              <View style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>Base Service</Text>
                <Text style={styles.breakdownAmount}>₹2,000</Text>
              </View>
              <View style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>Materials</Text>
                <Text style={styles.breakdownAmount}>₹400</Text>
              </View>
              <View style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>Platform Fee</Text>
                <Text style={styles.breakdownAmount}>₹100</Text>
              </View>
              <View style={[styles.breakdownRow, styles.totalRow]}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalAmount}>₹2,500</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Payment Methods Demo */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Methods (India-Specific)</Text>
          
          <View style={styles.paymentMethod}>
            <View style={styles.paymentHeader}>
              <View style={styles.recommendedBadge}>
                <Text style={styles.recommendedText}>Recommended</Text>
              </View>
            </View>
            <View style={styles.paymentContent}>
              <Text style={styles.paymentIcon}>📱</Text>
              <View style={styles.paymentInfo}>
                <Text style={styles.paymentName}>UPI</Text>
                <Text style={styles.paymentDescription}>PhonePe, Google Pay, Paytm</Text>
              </View>
              <View style={styles.radioSelected} />
            </View>
          </View>

          <View style={styles.paymentMethod}>
            <View style={styles.paymentContent}>
              <Text style={styles.paymentIcon}>💵</Text>
              <View style={styles.paymentInfo}>
                <Text style={styles.paymentName}>Cash</Text>
                <Text style={styles.paymentDescription}>Pay after work completion</Text>
              </View>
              <View style={styles.radioUnselected} />
            </View>
          </View>
        </View>

        {/* Success Message */}
        <View style={styles.successSection}>
          <Text style={styles.successTitle}>🎉 Design System Demo Complete!</Text>
          <Text style={styles.successText}>
            All Thekedari components are ready for production. 
            The trust-first design emphasizes worker verification, 
            transparent pricing, and India-specific features like UPI payments.
          </Text>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray[50],
  },
  scrollContainer: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  header: {
    paddingVertical: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.gray[900],
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 18,
    color: colors.gray[600],
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.gray[900],
    marginBottom: 16,
  },
  
  // Button Styles
  primaryButton: {
    backgroundColor: colors.primary[500],
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginBottom: 12,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '500',
  },
  secondaryButton: {
    backgroundColor: colors.secondary[500],
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginBottom: 12,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '500',
  },
  outlineButton: {
    borderColor: colors.primary[500],
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
  outlineButtonText: {
    color: colors.primary[600],
    fontSize: 16,
    fontWeight: '500',
  },

  // Category Card Styles
  categoryCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryIcon: {
    width: 48,
    height: 48,
    backgroundColor: colors.primary[50],
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  categoryIconText: {
    fontSize: 24,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.gray[900],
    marginBottom: 4,
  },
  categoryDescription: {
    fontSize: 14,
    color: colors.gray[600],
  },
  categoryFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.gray[50],
    borderRadius: 8,
    padding: 12,
  },
  availabilityIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  greenDot: {
    width: 8,
    height: 8,
    backgroundColor: '#22c55e',
    borderRadius: 4,
    marginRight: 8,
  },
  availabilityText: {
    fontSize: 14,
    color: colors.gray[700],
  },
  priceText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.primary[600],
  },

  // Worker Card Styles
  workerCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  workerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  workerAvatar: {
    width: 64,
    height: 64,
    backgroundColor: colors.primary[100],
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 2,
    borderColor: colors.primary[200],
  },
  workerAvatarText: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.primary[700],
  },
  workerInfo: {
    flex: 1,
  },
  workerNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  workerName: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.gray[900],
    marginRight: 8,
  },
  verifiedBadge: {
    backgroundColor: '#0ea5e9',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  verifiedText: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.white,
  },
  trustSection: {
    marginBottom: 12,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  starsText: {
    fontSize: 16,
    marginRight: 8,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.gray[700],
  },
  experienceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  experienceText: {
    fontSize: 14,
    color: colors.gray[600],
    marginRight: 16,
  },
  bidSection: {
    backgroundColor: colors.primary[50],
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  bidAmount: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.primary[700],
    marginBottom: 4,
  },
  bidDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  bidDetailText: {
    fontSize: 14,
    color: colors.gray[600],
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.gray[100],
    paddingTop: 12,
  },
  selectButton: {
    flex: 1,
    backgroundColor: colors.primary[500],
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginRight: 8,
  },
  selectButtonText: {
    color: colors.white,
    fontWeight: '500',
  },
  messageButton: {
    backgroundColor: colors.gray[100],
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  messageButtonText: {
    fontSize: 16,
  },

  // Price Display Styles
  priceDisplay: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  mainPrice: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 8,
  },
  currency: {
    fontSize: 20,
    fontWeight: '500',
    color: colors.gray[700],
  },
  amount: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.gray[900],
    marginLeft: 4,
  },
  transparentLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  transparentText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#22c55e',
  },
  breakdown: {
    backgroundColor: colors.gray[50],
    borderRadius: 8,
    padding: 12,
  },
  breakdownTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.gray[700],
    marginBottom: 8,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  breakdownLabel: {
    fontSize: 14,
    color: colors.gray[600],
  },
  breakdownAmount: {
    fontSize: 14,
    color: colors.gray[700],
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: colors.gray[200],
    paddingTop: 8,
    marginTop: 4,
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.gray[900],
  },
  totalAmount: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.gray[900],
  },

  // Payment Method Styles
  paymentMethod: {
    backgroundColor: colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.gray[200],
    padding: 16,
    marginBottom: 12,
  },
  paymentHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 8,
  },
  recommendedBadge: {
    backgroundColor: colors.primary[500],
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  recommendedText: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.white,
  },
  paymentContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  paymentInfo: {
    flex: 1,
  },
  paymentName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.gray[900],
    marginBottom: 2,
  },
  paymentDescription: {
    fontSize: 14,
    color: colors.gray[600],
  },
  radioSelected: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.primary[500],
    backgroundColor: colors.primary[500],
  },
  radioUnselected: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.gray[300],
  },

  // Success Section
  successSection: {
    backgroundColor: colors.primary[50],
    borderRadius: 12,
    padding: 20,
    marginTop: 8,
    borderWidth: 1,
    borderColor: colors.primary[200],
  },
  successTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.primary[700],
    marginBottom: 8,
    textAlign: 'center',
  },
  successText: {
    fontSize: 14,
    color: colors.primary[600],
    lineHeight: 20,
    textAlign: 'center',
  },
  bottomSpacing: {
    height: 32,
  },
});

export default App;