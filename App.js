import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');


const images = {
  maigreur: require('./assets/images/maigreur.png'),
  normal: require('./assets/images/normal.png'),
  surpoids: require('./assets/images/surpoids.png'),
  obese_moderate: require('./assets/images/obesite_moderee.png'),
  obese_severe: require('./assets/images/obesite_severe.png'),
};

export default function App() {
  const [poids, setPoids] = useState('');
  const [taille, setTaille] = useState('');
  const [imc, setImc] = useState(null);
  const [categorie, setCategorie] = useState(null);

  const calculerIMC = () => {
    if (poids && taille) {
      const pVal = parseFloat(poids);
      const tVal = parseFloat(taille) / 100; 
      const imcVal = pVal / (tVal * tVal);
      setImc(imcVal.toFixed(2));

     
      if (imcVal < 18.5) {
          setCategorie({ nom: 'Maigreur', couleur: '#00BCD4', image: images.maigreur });
      } else if (imcVal < 25) {
          setCategorie({ nom: 'Normal', couleur: '#4CAF50', image: images.normal });
      } else if (imcVal < 30) {
          setCategorie({ nom: 'Surpoids', couleur: '#FFC107', image: images.surpoids });
      } else if (imcVal < 40) {
          setCategorie({ nom: 'Obésité modérée', couleur: '#FF9800', image: images.obese_moderate });
      } else {
          setCategorie({ nom: 'Obésité Sévère', couleur: '#F44336', image: images.obese_severe });
      }
    }
  };

  const reinitialiser = () => {
    setPoids('');
    setTaille('');
    setImc(null);
    setCategorie(null);
  };

  const handleNumberInput = (num) => {

    if (!imc) {

        setPoids(poids + num);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>IMC For II-Master BDCC 1</Text>
      </View>

      <View style={styles.card}>
        {/* Input Poids */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Poids</Text>
          <TextInput
            style={styles.input}
            placeholder="0"
            placeholderTextColor="#999"
            value={poids}
            onChangeText={setPoids}
            keyboardType="decimal-pad"
          />
          <Text style={styles.unit}>Kg</Text>
        </View>

        {/* Input Taille */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Taille</Text>
          <TextInput
            style={styles.input}
            placeholder="0"
            placeholderTextColor="#999"
            value={taille}
            onChangeText={setTaille}
            keyboardType="decimal-pad"
          />
          <Text style={styles.unit}>Cm</Text>
        </View>

        {/* Bouton Calculer */}
        <TouchableOpacity
          style={styles.boutonCalculer}
          onPress={calculerIMC}
        >
          <Text style={styles.boutonTexte}>Calculer IMC</Text>
        </TouchableOpacity>

        {/* Résultat */}
        {imc && (
          <View style={styles.resultat}>
            <Text style={styles.resultatTexte}>
              Votre IMC est: {imc}
            </Text>
            <View
              style={[
                styles.categorieBox,
                { backgroundColor: categorie.couleur + '20' },
              ]}
            >
              <Text style={[styles.categorieNom, { color: categorie.couleur }]}>
                {categorie.emoji} {categorie.nom}
              </Text>
            </View>

            {/* Barre IMC */}
            <View style={styles.barreContainer}>
              <View style={[styles.barreSegment, { backgroundColor: '#00BCD4', flex: 1 }]} />
              <View style={[styles.barreSegment, { backgroundColor: '#4CAF50', flex: 1.35 }]} />
              <View style={[styles.barreSegment, { backgroundColor: '#FFC107', flex: 1 }]} />
              <View style={[styles.barreSegment, { backgroundColor: '#FF9800', flex: 1 }]} />
              <View style={[styles.barreSegment, { backgroundColor: '#F44336', flex: 1 }]} />
            </View>

            <View style={styles.legendes}>
              <Text style={[styles.legende, { color: '#00BCD4' }]}>{'<18.5'}</Text>
              <Text style={[styles.legende, { color: '#4CAF50' }]}>{'18.5-25'}</Text>
              <Text style={[styles.legende, { color: '#FFC107' }]}>{'25-30'}</Text>
              <Text style={[styles.legende, { color: '#FF9800' }]}>{'30-40'}</Text>
              <Text style={[styles.legende, { color: '#F44336' }]}>{'> 40'}</Text>
            </View>

            {/* Image illustratif selon la catégorie */}
            <View style={styles.imageContainer}>
              {categorie && categorie.image ? (
                <Image source={categorie.image} style={styles.resultImage} />
              ) : null}
            </View>

            {/* Bouton Réinitialiser */}
            <TouchableOpacity
              style={styles.boutonReinitialiser}
              onPress={reinitialiser}
            >
              <Text style={styles.boutonTexte}>Réinitialiser</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f5f5f5',
    paddingVertical: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    textAlign: 'center',
    marginTop: 10,
  },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  inputGroup: {
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#e0e0e0',
    paddingBottom: 10,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    width: 60,
  },
  input: {
    flex: 1,
    marginHorizontal: 15,
    fontSize: 16,
    color: '#333',
    paddingVertical: 8,
  },
  unit: {
    fontSize: 14,
    fontWeight: '600',
    color: '#999',
    width: 40,
    textAlign: 'right',
  },
  boutonCalculer: {
    backgroundColor: '#7C3AED',
    borderRadius: 25,
    paddingVertical: 14,
    marginTop: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  boutonReinitialiser: {
    backgroundColor: '#7C3AED',
    borderRadius: 25,
    paddingVertical: 12,
    marginTop: 15,
    alignItems: 'center',
  },
  boutonTexte: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  resultat: {
    marginTop: 10,
  },
  resultatTexte: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    textAlign: 'center',
    marginBottom: 15,
  },
  categorieBox: {
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  categorieNom: {
    fontSize: 16,
    fontWeight: '600',
  },
  barreContainer: {
    flexDirection: 'row',
    height: 20,
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 10,
  },
  barreSegment: {
    borderRadius: 10,
  },
  legendes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
    paddingHorizontal: 5,
  },
  legende: {
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
    flex: 1,
  },
  imageContainer: {
    alignItems: 'center',
    marginVertical: 15,
  },
  emoji: {
    fontSize: 60,
  },
  resultImage: {
    width: 140,
    height: 140,
    resizeMode: 'contain',
  },
});