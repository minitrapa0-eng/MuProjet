import { NavigationContainer } from '@react-navigation/native';
import DrawerNavigator from './navigation/DrawerNavigator';
import { InitDB } from './data/InitDB';
import { useEffect } from 'react';

const App = () => {
  useEffect(() => {
    const initializeDB = async () => {
      await InitDB();
    };
    initializeDB();
  }, []);

  return (
    // NavigationContainer: permet à ton app de gérer les transitions entre les écrans
    <NavigationContainer>
      <DrawerNavigator />
    </NavigationContainer>
  );
};

export default App;
