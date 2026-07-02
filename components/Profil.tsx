import { StyleSheet, Text, View } from "react-native";
import { Image } from "expo-image";

const profilImage = require('@/assets/images/snappy.png');

export default function Profil() {
    return(
        <View style={styles.Profil}>
            <Image source={profilImage} style={styles.gambarProfil}/>
            <View style={styles.teksContainer}>
                <Text style={styles.teksTebal}>Snappy Professor</Text>
                <Text>always@gamil.com</Text>
                <Text>+62726747624862</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    gambarProfil:{
        width: 50,
        height: 50,
        borderRadius: 25,
        marginEnd: 12,
    },
    Profil:{
        flexDirection: 'row',
        alignItems: 'center',
        padding: 6,
        height: 72,
    },
    teksTebal:{
        fontWeight: 200,
        fontSize: 18,
    },
    teksContainer:{
        justifyContent: "space-around",
        flex: 1,
        height: "100%",
    }
})