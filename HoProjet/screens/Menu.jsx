import { Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

const Menu = ({navigation}) => {
    return (
        <SafeAreaView style={{flex:1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fafafa'}}>
            <View style={{alignItems: 'center', paddingHorizontal: 20}}>
                <Text style={{fontSize: 32, fontWeight: 'bold', color: '#333', marginBottom: 16}}>
                    Bienvenue ! 👋
                </Text>
                <Text style={{fontSize: 18, color: '#666', textAlign: 'center', lineHeight: 26, marginBottom: 8}}>
                    Découvrez notre catalogue de produits
                </Text>
                <Text style={{fontSize: 16, color: '#999', textAlign: 'center', marginTop: 8}}>
                    Utilisez les onglets en bas pour naviguer
                </Text>
            </View>
        </SafeAreaView>
    )} 
export default Menu