import React, { useState, useEffect } from 'react';
import { View, Image, Text, TextInput, TouchableOpacity } from 'react-native';
import { Bell, MapPin } from 'lucide-react-native';
import * as Location from 'expo-location';

export default function Header() {
    const [city, setCity] = useState<string>("Buscando...");

    useEffect(() => {
        (async () => {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                setCity('Permissão negada');
                return;
            }
            
            let location = await Location.getCurrentPositionAsync({});

            let adress = await Location.reverseGeocodeAsync({
                latitude: location.coords.latitude,
                longitude: location.coords.longitude
            });

            if (adress.length > 0) {
                const cityName = adress[0].city || adress[0].subregion || "Local Desconhecido";
                setCity(cityName);
            }
        })();
    }, []);

    return (
        <View className="bg-green-600 p-4 pt-12">
            <View className="flex-row items-center justify-between">
                <TouchableOpacity className="w-12 h-12 rounded-full bg-gray-300 overflow-hidden">
                    <Image source={{ uri: 'https://avatars.githubusercontent.com/u/47285683?v=4' }} className="w-full h-full"/>
                </TouchableOpacity>

                <View className="flex-1 mx-4 bg-white rounded-full px-4 h-12 justify-center">
                    <TextInput placeholder="Buscar por cidade" className="flex-1 h-8"/>
                </View>

                <TouchableOpacity>
                    <Bell color="white" size={28}/>
                </TouchableOpacity>
            </View>

            <View className="flex-row items-center mt-4">
                <MapPin color="black" size={16}/>
                <Text className="ml-1 font-bold text-black">{city}</Text>
            </View>
        </View>
    )
}