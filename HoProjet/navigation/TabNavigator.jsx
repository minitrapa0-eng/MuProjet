import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Catalogue from '../screens/Catalogue';
import Panier from '../screens/Panier';
import Connexion from '../screens/Connexion';
import Inscription from '../screens/Inscirption';
import Menu from '../screens/Menu';
import { Ionicons } from '@expo/vector-icons';
import { useMemo, useCallback } from 'react';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  // useCallback pour mémoriser la fonction tabBarIcon et éviter les re-renders
  const getTabBarIcon = useCallback((routeName, color, size) => {
    let iconName;

    if (routeName === 'Accueil') {
      iconName = 'home';
    } else if (routeName === 'Catalogue') {
      iconName = 'grid';
    } else if (routeName === 'Panier') {
      iconName = 'cart';
    } else if (routeName === 'Connexion') {
      iconName = 'log-in';
    } else if (routeName === 'Inscription') {
      iconName = 'person-add';
    }

    return <Ionicons name={iconName} size={size} color={color} />;
  }, []);

  // useCallback pour mémoriser screenOptions (doit être une fonction)
  const screenOptions = useCallback(({ route }) => ({
    tabBarIcon: ({ color, size }) => getTabBarIcon(route.name, color, size),
    headerShown: false,
  }), [getTabBarIcon]);

  return (
    <Tab.Navigator screenOptions={screenOptions}>
      <Tab.Screen name="Accueil" component={Menu} />
      <Tab.Screen name="Catalogue" component={Catalogue} />
      <Tab.Screen name="Connexion" component={Connexion} />
      <Tab.Screen name="Inscription" component={Inscription} />
      <Tab.Screen name="Panier" component={Panier} />
    </Tab.Navigator>
  );
};

export default TabNavigator;

