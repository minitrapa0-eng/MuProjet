import { createDrawerNavigator } from '@react-navigation/drawer';
import TabNavigator from './TabNavigator';
import { ProfilScreen } from '../screens/ProfilScreen';
import { Ionicons } from '@expo/vector-icons';
import { useMemo, useCallback } from 'react';

// permet de créer une navigation par tiroir (menu latéral)
const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
  // useCallback pour mémoriser la fonction drawerIcon
  const getMenuPrincipalIcon = useCallback(({ color, size }) => (
    <Ionicons name="home-outline" size={size} color={color} />
  ), []);

  const getProfilIcon = useCallback(({ color, size }) => (
    <Ionicons name="person-outline" size={size} color={color} />
  ), []);

  // useMemo pour mémoriser les options et éviter les recalculs
  const menuPrincipalOptions = useMemo(() => ({
    drawerIcon: getMenuPrincipalIcon,
  }), [getMenuPrincipalIcon]);

  const profilOptions = useMemo(() => ({   
    drawerIcon: getProfilIcon,
  }), [getProfilIcon]); 

  return (
    <Drawer.Navigator initialRouteName="Menu Principal">
      <Drawer.Screen
        name="Menu Principal"
        component={TabNavigator}
        options={menuPrincipalOptions}
      />
      {/* Le Drawer contient une entrée appelée "Menu Principal", et cette entrée affiche le composant TabNavigator, c'est-à-dire le menu Bottom Tabs */}
      <Drawer.Screen
        name="Profil"
        component={ProfilScreen}
        options={profilOptions}
      />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;

