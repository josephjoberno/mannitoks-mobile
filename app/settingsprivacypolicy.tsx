import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native-virtualized-view';
import Header from '../components/Header';
import { COLORS } from '../constants';
import { useTheme } from '../theme/ThemeProvider';

// Settings Privacy Policy
const SettingsPrivacyPolicy = () => {
    const { colors, dark } = useTheme();

    const Section = ({ index, title, body }: { index: number; title: string; body: string }) => (
        <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>
                <Text style={styles.sectionNumber}>{`${index}. `}</Text>
                {title}
            </Text>
            <Text style={[styles.paragraph, { color: dark ? COLORS.grayscale400 : '#5A5A5A' }]}>{body}</Text>
        </View>
    );

    return (
        <SafeAreaView style={[styles.area, { backgroundColor: colors.background }]}>
            <View style={[styles.container, { backgroundColor: colors.background }]}>
                <StatusBar hidden />
                <Header title="Privacy Policy" />

                <ScrollView
                    style={styles.scroll}
                    contentContainerStyle={{ paddingBottom: 32 }}
                    showsVerticalScrollIndicator={false}
                >
                    <Text style={styles.leadTitle}>
                        <Text
                            style={[
                                styles.bold,
                                { color: dark ? COLORS.white : COLORS.greyscale900 },
                            ]}
                        >
                            Effective Date: December 19, 2026{'\n'}
                        </Text>
                    </Text>

                    <Text style={[styles.paragraph, { color: dark ? COLORS.grayscale400 : '#5A5A5A' }]}>
                        Welcome to Mannitoks! Your privacy is important to us. This Privacy Policy explains how we
                        collect, use, disclose, and protect your information when you use our money transfer
                        services and mobile application.
                    </Text>

                    <Section
                        index={1}
                        title="Information We Collect"
                        body="We collect information you provide directly (name, email, phone, address, date of birth), identity/KYC documents (government ID, selfie/biometrics where permitted), financial details (linked bank or wallet info), and transaction data (amounts, recipients, currency, timestamps, notes). We also collect device and usage data (IP address, device identifiers, app version, diagnostics, crash logs) and location data when you enable it for features like nearby services or compliance checks."
                    />
                    <Section
                        index={2}
                        title="How We Use Your Information"
                        body="We use your information to provide and operate transfers and wallet features, process payments and refunds, verify identity (KYC/AML), detect and prevent fraud, comply with legal obligations, provide support, communicate updates and receipts, improve and personalize the app, and show fees/exchange rates relevant to your corridor."
                    />
                    <Section
                        index={3}
                        title="Legal Bases for Processing"
                        body="Depending on your location, we process data based on contract necessity (to deliver transfers), legitimate interests (to protect users and improve services), legal obligations (KYC/AML, sanctions screening, recordkeeping), and consent (where required, such as for certain marketing or precise location)."
                    />
                    <Section
                        index={4}
                        title="Sharing & Disclosures"
                        body="We share information with payment partners, banks, card networks, payout agents, identity verification providers, analytics and cloud hosting vendors, and regulators or law enforcement when legally required. We do not sell your personal data. Third parties are bound by contractual and legal obligations to protect your data and use it only for specified purposes."
                    />
                    <Section
                        index={5}
                        title="International Data Transfers"
                        body="Your information may be transferred to and processed in countries other than your own to complete cross-border payments or for service operations. Where required, we use appropriate safeguards (such as contractual clauses) to protect your data."
                    />
                    <Section
                        index={6}
                        title="Data Retention"
                        body="We retain personal and transactional data for as long as necessary to provide services, meet legal/AML recordkeeping requirements, resolve disputes, and enforce agreements. Retention periods vary by jurisdiction and transaction type."
                    />
                    <Section
                        index={7}
                        title="Security"
                        body="We employ administrative, technical, and physical safeguards including encryption in transit and at rest, access controls, multi-factor authentication options, and continuous monitoring. No system is completely secure; please protect your device and credentials."
                    />
                    <Section
                        index={8}
                        title="Your Rights & Choices"
                        body="Depending on your location, you may have rights to access, correct, delete, or port your data; object to or restrict certain processing; and withdraw consent where processing is based on consent. You can manage some preferences in Settings or contact us to exercise rights subject to legal limits."
                    />
                    <Section
                        index={9}
                        title="Cookies & Analytics"
                        body="We use cookies, SDKs, and similar technologies for authentication, fraud prevention, and analytics to improve performance and reliability. You can manage certain preferences in your device or browser settings; some features may not function without essential cookies."
                    />
                    <Section
                        index={10}
                        title="Children’s Privacy"
                        body="Mannitoks is intended for individuals who can legally enter a contract (typically 18+). We do not knowingly collect personal data from children without appropriate consent where required by law."
                    />
                    <Section
                        index={11}
                        title="Third-Party Links & Services"
                        body="The app may link to third-party sites or services (banks, payout partners). Their privacy practices are governed by their own policies; we encourage you to review them."
                    />
                    <Section
                        index={12}
                        title="Policy Updates"
                        body="We may update this Privacy Policy to reflect changes in technology, law, or our services. We will post the updated date above and, where appropriate, notify you via the app or email. Your continued use of Mannitoks signifies acceptance of the updated policy."
                    />
                    <Section
                        index={13}
                        title="Contact Us"
                        body="Questions or requests regarding this Privacy Policy can be sent to privacy@mannitoks.app. Please include your name, registered email or phone, and a description of your request."
                    />
                </ScrollView>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    area: {
        flex: 1,
        backgroundColor: COLORS.white,
    },
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
        padding: 16,
    },
    scroll: {
        marginTop: 8,
    },
    leadTitle: {
        fontSize: 16,
        lineHeight: 24,
        color: COLORS.greyscale900,
        marginBottom: 8,
    },
    bold: {
        fontFamily: 'bold',
    },
    section: { marginTop: 20 },
    sectionTitle: {
        fontSize: 16,
        fontFamily: 'bold',
        color: COLORS.greyscale900,
        marginBottom: 8,
    },
    sectionNumber: {
        fontFamily: 'bold',
    },
    paragraph: {
        fontSize: 14,
        lineHeight: 22,
        color: '#5A5A5A',
        fontFamily: 'regular',
    },
});

export default SettingsPrivacyPolicy;
