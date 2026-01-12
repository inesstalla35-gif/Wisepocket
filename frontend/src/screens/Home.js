import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Dimensions,
  StyleSheet,
  ScrollView,
  StatusBar,
  Platform,
  BackHandler,
  Vibration,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';

// Screens
import Dashboard from './Dashboard';
import Transaction from './Transaction';
import Objectifs from './Objectifs';
import AnalysePrediction from './AnalysePrediction';
import Historique from './Historique';
import CompteUtilisateur from './CompteUtilisateur';
import ProfileScreen from './profile';

const { width } = Dimensions.get('window');
const MENU_WIDTH = width * 0.78;

/* ================= COLORS ================= */
const COLORS = {
  primary: '#4361EE',
  background: '#FFFFFF',
  card: '#F8FAFC',
  text: '#0F172A',
  textSecondary: '#64748B',
  border: '#E2E8F0',
  overlay: 'rgba(15,23,42,0.5)',
  danger: '#EF4444',
};

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [history, setHistory] = useState(['dashboard']);
  const [menuOpen, setMenuOpen] = useState(false);

  const slideAnim = useRef(new Animated.Value(-MENU_WIDTH)).current;

  /* ================= ANDROID BACK ================= */
  useEffect(() => {
    const backAction = () => {
      if (menuOpen) {
        closeMenu();
        return true;
      }

      if (history.length > 1) {
        const newHistory = [...history];
        newHistory.pop();
        setHistory(newHistory);
        setActiveTab(newHistory[newHistory.length - 1]);
        return true;
      }

      return false;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, [menuOpen, history]);

  /* ================= MENU ================= */
  const openMenu = () => {
    setMenuOpen(true);
    Animated.spring(slideAnim, {
      toValue: 0,
      damping: 20,
      stiffness: 120,
      useNativeDriver: true,
    }).start();
  };

  const closeMenu = () => {
    Animated.spring(slideAnim, {
      toValue: -MENU_WIDTH,
      damping: 20,
      stiffness: 120,
      useNativeDriver: true,
    }).start(() => setMenuOpen(false));
  };

  const navigate = (tab) => {
    Vibration.vibrate(30);
    if (tab !== activeTab) {
      setHistory((prev) => [...prev, tab]);
      setActiveTab(tab);
    }
    if (menuOpen) closeMenu();
  };

  /* ================= CONTENT ================= */
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'transactions': return <Transaction />;
      case 'objectifs': return <Objectifs />;
      case 'analyse': return <AnalysePrediction />;
      case 'historique': return <Historique />;
      case 'profil': return <ProfileScreen />;
      case 'compte': return <CompteUtilisateur />;
      default: return <Dashboard />;
    }
  };

  const drawerItems = [
    { key: 'dashboard', label: 'Tableau de bord', icon: 'home' },
    { key: 'objectifs', label: 'Objectifs', icon: 'target' },
    { key: 'transactions', label: 'Transactions', icon: 'repeat' },
    { key: 'analyse', label: 'Analyse', icon: 'activity' },
    { key: 'historique', label: 'Historique', icon: 'archive' },
    { key: 'compte', label: 'Paramètres', icon: 'settings' },
  ];

  const bottomTabs = [
    { key: 'dashboard', label: 'Accueil', icon: 'home' },
    { key: 'transactions', label: 'Transactions', icon: 'repeat' },
    { key: 'objectifs', label: 'Objectifs', icon: 'target' },
    { key: 'analyse', label: 'Analyse', icon: 'activity' },
    { key: 'profil', label: 'Profil', icon: 'user' },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* ================= HEADER ================= */}
      <View style={styles.header}>
        <TouchableOpacity onPress={openMenu}>
          <Feather name="menu" size={24} color={COLORS.text} />
        </TouchableOpacity>

        <Text style={styles.title}>WisePocket</Text>

        <TouchableOpacity onPress={() => navigate('profil')}>
          <Feather name="user" size={22} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      {/* ================= CONTENT ================= */}
      <View style={styles.content}>
        {renderContent()}
      </View>

      {/* ================= BOTTOM MENU ================= */}
      <View style={styles.bottomBar}>
        {bottomTabs.map(tab => (
          <TouchableOpacity
            key={tab.key}
            style={styles.bottomItem}
            onPress={() => navigate(tab.key)}
          >
            <Feather
              name={tab.icon}
              size={22}
              color={activeTab === tab.key ? COLORS.primary : COLORS.textSecondary}
            />
            <Text
              style={[
                styles.bottomText,
                { color: activeTab === tab.key ? COLORS.primary : COLORS.textSecondary },
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* ================= DRAWER ================= */}
      <Animated.View
        style={[
          styles.drawer,
          { transform: [{ translateX: slideAnim }] },
        ]}
      >
        <ScrollView>
          {drawerItems.map(item => (
            <TouchableOpacity
              key={item.key}
              style={[
                styles.drawerItem,
                activeTab === item.key && { backgroundColor: `${COLORS.primary}20` },
              ]}
              onPress={() => navigate(item.key)}
            >
              <Feather
                name={item.icon}
                size={20}
                color={activeTab === item.key ? COLORS.primary : COLORS.textSecondary}
              />
              <Text style={styles.drawerText}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </Animated.View>

      {/* ================= OVERLAY ================= */}
      {menuOpen && (
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={closeMenu}
        />
      )}
    </SafeAreaView>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  header: {
    height: 56,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.background,
    elevation: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
  },
  content: {
    flex: 1,
    padding: 16,
    paddingBottom: 70, // IMPORTANT pour le menu bas
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 64,
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.background,
  },
  bottomItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomText: {
    fontSize: 11,
    marginTop: 2,
  },
  drawer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: MENU_WIDTH,
    backgroundColor: COLORS.card,
    paddingTop: 60,
    zIndex: 20,
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 10,
    marginBottom: 6,
  },
  drawerText: {
    marginLeft: 12,
    fontSize: 16,
    color: COLORS.text,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.overlay,
    zIndex: 10,
  },
});
