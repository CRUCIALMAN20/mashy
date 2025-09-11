import React from 'react';
import {
  View,
  Text,
  Modal,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { PRIMARY_COLOR, WHITE, DARK_GRAY, GRAY } from '../assets/styles';

interface TermsModalProps {
  visible: boolean;
  onClose: () => void;
}

const TermsModal: React.FC<TermsModalProps> = ({ visible, onClose }) => {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Terms of Service & Privacy Policy</Text>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeText}>Close</Text>
          </TouchableOpacity>
        </View>
        
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.sectionTitle}>Terms of Service</Text>
          <Text style={styles.text}>
            Welcome to Smashy! By using our dating app, you agree to the following terms:
          </Text>
          
          <Text style={styles.subsectionTitle}>1. Eligibility</Text>
          <Text style={styles.text}>
            • You must be at least 18 years old to use this service{'\n'}
            • You must provide accurate and truthful information{'\n'}
            • You are responsible for maintaining the security of your account
          </Text>
          
          <Text style={styles.subsectionTitle}>2. User Conduct</Text>
          <Text style={styles.text}>
            • Be respectful and kind to other users{'\n'}
            • Do not share inappropriate content{'\n'}
            • No harassment, bullying, or offensive behavior{'\n'}
            • Report any suspicious or inappropriate activity
          </Text>
          
          <Text style={styles.subsectionTitle}>3. Content Policy</Text>
          <Text style={styles.text}>
            • Upload only photos of yourself{'\n'}
            • No nudity or sexually explicit content{'\n'}
            • No copyrighted material{'\n'}
            • We reserve the right to remove inappropriate content
          </Text>
          
          <Text style={styles.subsectionTitle}>4. Privacy & Safety</Text>
          <Text style={styles.text}>
            • Never share personal information like home address or financial details{'\n'}
            • Meet in public places for first dates{'\n'}
            • Trust your instincts and report concerning behavior{'\n'}
            • We are not responsible for offline interactions
          </Text>
          
          <Text style={styles.sectionTitle}>Privacy Policy</Text>
          <Text style={styles.text}>
            Your privacy is important to us. Here's how we handle your data:
          </Text>
          
          <Text style={styles.subsectionTitle}>Information We Collect</Text>
          <Text style={styles.text}>
            • Profile information (name, age, photos, interests){'\n'}
            • Location data (to show distance and nearby users){'\n'}
            • Usage data (to improve our service){'\n'}
            • Messages and interactions within the app
          </Text>
          
          <Text style={styles.subsectionTitle}>How We Use Your Information</Text>
          <Text style={styles.text}>
            • To provide and improve our dating service{'\n'}
            • To show you compatible matches{'\n'}
            • To facilitate communication between users{'\n'}
            • To ensure safety and prevent abuse
          </Text>
          
          <Text style={styles.subsectionTitle}>Information Sharing</Text>
          <Text style={styles.text}>
            • We do not sell your personal information{'\n'}
            • Profile information is visible to other users{'\n'}
            • We may share data to comply with legal requirements{'\n'}
            • Anonymous usage data may be used for analytics
          </Text>
          
          <Text style={styles.subsectionTitle}>Data Security</Text>
          <Text style={styles.text}>
            • We use encryption to protect your data{'\n'}
            • Regular security audits and updates{'\n'}
            • You can delete your account and data at any time{'\n'}
            • Contact us for any privacy concerns
          </Text>
          
          <Text style={styles.subsectionTitle}>Contact Information</Text>
          <Text style={styles.text}>
            For questions about these terms or your privacy, contact us at:{'\n'}
            Email: support@smashy.com{'\n'}
            Last updated: September 2025
          </Text>
          
          <View style={styles.bottomSpacer} />
        </ScrollView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
    backgroundColor: WHITE,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: DARK_GRAY,
    flex: 1,
  },
  closeButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    backgroundColor: PRIMARY_COLOR,
    borderRadius: 20,
  },
  closeText: {
    color: WHITE,
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: DARK_GRAY,
    marginTop: 20,
    marginBottom: 15,
  },
  subsectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: DARK_GRAY,
    marginTop: 15,
    marginBottom: 8,
  },
  text: {
    fontSize: 14,
    lineHeight: 20,
    color: DARK_GRAY,
    marginBottom: 10,
  },
  bottomSpacer: {
    height: 50,
  },
});

export default TermsModal;
