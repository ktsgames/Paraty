import React from 'react';
import {
    View,
    Text,
    Button,
    Image
} from 'react-native';

import estilo from './Telas/estilo/estiloInicio';

import { router } from 'expo-router';
import Imagem01 from './Telas/mg.png';

export default function Inicio() {

    function Passeios() {
        router.navigate('/Telas/Passeios');
    }
   
    function Res() {
        router.navigate('./Telas/Res')
    }
   

    function Hospedagem() {
        router.navigate('/Telas/Hospedagem');
    }

    return (
        <View style={estilo.container}>
            <View style={estilo.box}>

                <Text style={estilo.textoparati}>
                    Paraty
                </Text>

                <Text style={estilo.texto}>
                    Saiba o que visitar em Paraty.
                </Text>

                <Image
                    style={estilo.img}
                    source={Imagem01}
                />

                <Button
                    color="#556B2F"
                    title="Ver Passeios"
                    onPress={Passeios}
                />
                  <Button
                    color="#556B2F"
                    title="Ver Restaurantes"
                    onPress={Res}
                />

                <Button
                    
                    color="#556B2F"
                    title="Ver Hospedagem"
                    onPress={Hospedagem}
                />

                
            </View>
        </View>
    );
}