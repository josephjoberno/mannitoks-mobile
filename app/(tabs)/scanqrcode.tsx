import { COLORS, SIZES, icons, images } from '@/constants';
import { useTheme } from '@/theme/ThemeProvider';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import React, { useEffect, useRef, useState } from 'react';
import {
  Image,
  ImageBackground,
  Platform,
  StatusBar as RNStatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const FRAME_SIZE = Math.min(SIZES.width * 0.75, 280);

const ScanQRCodeScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp<any>>();
  const { dark: _dark } = useTheme();
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const [torchOn, setTorchOn] = useState(false);
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    if (!permission) requestPermission();
  }, [permission, requestPermission]);

  const handleBarCodeScanned = ({ data: _data }: { data: string }) => {
    if (scanned) return;
    setScanned(true);
    // Example: navigate or handle the scanned result
    // navigation.navigate('ResultScreen', { code: data });
  };

  if (!permission) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={{ color: COLORS.white }}>Requesting camera permission...</Text>
      </SafeAreaView>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={{ color: COLORS.white, marginBottom: 10 }}>
          Camera access is required to scan QR codes
        </Text>
        <TouchableOpacity style={styles.permBtn} onPress={requestPermission}>
          <Text style={styles.permText}>Grant Permission</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.area]}>
      <ImageBackground
        source={images.background}
        style={styles.bg}
        resizeMode="cover"
      >
        <CameraView
          ref={cameraRef}
          facing="back"
          onBarcodeScanned={handleBarCodeScanned}
          barcodeScannerSettings={{
            barcodeTypes: ['qr'],
          }}
          enableTorch={torchOn}
          style={StyleSheet.absoluteFillObject}
        />

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image source={icons.cancel} style={[styles.headerIcon, { tintColor: COLORS.white }]} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Scan QR Code</Text>
          <TouchableOpacity>
            <Image source={icons.moreCircle} style={[styles.headerIcon, { tintColor: COLORS.white }]} />
          </TouchableOpacity>
        </View>

        {/* Scan Frame */}
        <View style={styles.overlay}>
          <View style={styles.topOverlay} />
          <View style={styles.middleRow}>
            <View style={styles.sideOverlay} />
            <View style={styles.frameWrap}>
              <View style={styles.frame} />
              {/* Red corners */}
              <View style={[styles.corner, styles.tl]} />
              <View style={[styles.corner, styles.tr]} />
              <View style={[styles.corner, styles.bl]} />
              <View style={[styles.corner, styles.br]} />
            </View>
            <View style={styles.sideOverlay} />
          </View>
          <View style={styles.bottomOverlay} />
        </View>

        {/* Manual entry */}
        <View style={styles.manualWrap}>
          <Text style={styles.hint}>Can’t scan the QR code?</Text>
          <TouchableOpacity
            style={styles.manualBtn}
            onPress={() => { }}
          >
            <Text style={styles.manualText}>Enter Contact Manually</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom controls */}
        <View style={styles.controls}>
          <TouchableOpacity style={styles.smallCircle}>
            <Image source={icons.folder} style={[styles.smallIcon, { tintColor: COLORS.white }]} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.bigCircle}
            onPress={() => navigation.navigate("contactdetailsfromqrcode")}
            activeOpacity={0.85}>
            <View style={styles.bigInner} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.smallCircle} onPress={() => setTorchOn(!torchOn)}>
            <Image
              source={icons.image}
              style={[
                styles.smallIcon,
                { tintColor: COLORS.white, opacity: torchOn ? 1 : 0.6 },
              ]}
            />
          </TouchableOpacity>
        </View>
        {Platform.OS === 'ios' && <RNStatusBar barStyle="light-content" />}
      </ImageBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  area: { 
    flex: 1, 
    backgroundColor: COLORS.black 
  },
  bg: { 
    flex: 1 
  },
  center: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: COLORS.black 
  },
  permBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
  },
  permText: { 
    color: COLORS.white, 
    fontFamily: 'semiBold'
   },
  header: {
    position: 'absolute',
    top: 8,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 9999
  },
  headerIcon: { 
    width: 24, 
    height: 24 
  },
  headerTitle: { 
    color: COLORS.white, 
    fontSize: 18, 
    fontFamily: 'bold' 
  },
  overlay: { 
    ...StyleSheet.absoluteFillObject 
  },
  topOverlay: { 
    flex: 1, 
    backgroundColor: 'rgba(0,0,0,0.35)' 
  },
  middleRow: { 
    flexDirection: 'row' 
  },
  sideOverlay: { 
    flex: 1, 
    backgroundColor: 'rgba(0,0,0,0.35)' 
  },
  bottomOverlay: { 
    flex: 1, 
    backgroundColor: 'rgba(0,0,0,0.35)'
   },
  frameWrap: {
    width: FRAME_SIZE,
    height: FRAME_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  frame: {
    position: 'absolute',
    width: FRAME_SIZE,
    height: FRAME_SIZE,
    borderRadius: 12,
    borderColor: 'rgba(255, 71, 87, 0.3)',
    borderWidth: 6,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  corner: {
    position: 'absolute',
    width: 56,
    height: 56,
    borderColor: COLORS.primary,
  },
  tl: { top: 0, left: 0, borderTopWidth: 6, borderLeftWidth: 6 },
  tr: { top: 0, right: 0, borderTopWidth: 6, borderRightWidth: 6 },
  bl: { bottom: 0, left: 0, borderBottomWidth: 6, borderLeftWidth: 6 },
  br: { bottom: 0, right: 0, borderBottomWidth: 6, borderRightWidth: 6 },

  manualWrap: {
    position: 'absolute',
    bottom: 150,
    left: 0,
    right: 0,
    alignItems: 'center',
    gap: 10,
  },
  hint: { 
    color: COLORS.white, 
    opacity: 0.9, 
    fontSize: 13 
  },
  manualBtn: {
    height: 44,
    paddingHorizontal: 20,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  manualText: { 
    color: COLORS.white, 
    fontSize: 14, 
    fontFamily: 'semiBold' 
  },
  controls: {
    position: 'absolute',
    bottom: 52,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  smallCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  smallIcon: { 
    width: 24, 
    height: 24 
  },
  bigCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 6,
    borderColor: COLORS.primary,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bigInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.white,
  },
});

export default ScanQRCodeScreen;