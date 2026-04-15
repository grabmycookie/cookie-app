import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, Image, TouchableOpacity, Modal, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const COOKIE_DATA = [
  {
    id: '1',
    name: '보성 말차 쿠키',
    image: require('../../assets/images/matcha_cookie.jpg'), // 정확한 상대 경로로 수정!
    description: '보성 어린 잎 말차의 진한 풍미와 화이트 초코의 만남',
    recipe: '1. 버터를 부드럽게 풀고 설탕을 섞습니다.\n2. 보성 말차 가루와 가루류를 체 쳐 넣습니다.\n3. 화이트 초코칩을 듬뿍 넣고 반죽합니다.\n4. 180°C 예열된 오븐에서 12분간 굽습니다.',
    ingredients: ['보성 말차 가루', '화이트 초코칩', '무염 버터'],
    color: '#E8F5E9',
  },
  {
    id: '2',
    name: '블랙 세사미 쿠키',
    image: require('../../assets/images/black_sesame_cookie.jpg'), // 정확한 상대 경로로 수정!
    description: '국산 흑임자의 고소함이 톡톡 터지는 K-디저트의 정수',
    recipe: '1. 볶은 흑임자를 곱게 갈아 준비합니다.\n2. 버터 베이스에 흑임자 페이스트를 섞습니다.\n3. 피칸을 다져 넣어 식감을 살립니다.\n4. 175°C 오븐에서 15분간 바삭하게 굽습니다.',
    ingredients: ['볶은 흑임자', '흑임자 페이스트', '피칸'],
    color: '#F5F5F5',
  }
];

export default function CookieApp() {
  const [selectedCookie, setSelectedCookie] = useState(null);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Seoul Welcome Cookie 🍪</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {COOKIE_DATA.map((cookie) => (
          <View key={cookie.id} style={[styles.card, { backgroundColor: cookie.color }]}>
            <Image source={cookie.image} style={styles.cookieImage} />
            <View style={styles.cardContent}>
              <Text style={styles.cookieName}>{cookie.name}</Text>
              <Text style={styles.description}>{cookie.description}</Text>
              
              <TouchableOpacity 
                style={styles.recipeButton} 
                onPress={() => setSelectedCookie(cookie)}
              >
                <Text style={styles.recipeButtonText}>상세 레시피 보기</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* 상세 레시피 팝업창 (Modal) */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={selectedCookie !== null}
        onRequestClose={() => setSelectedCookie(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedCookie && (
              <>
                <Text style={styles.modalTitle}>{selectedCookie.name}</Text>
                <Text style={styles.modalSectionTitle}>[베이킹 순서]</Text>
                <Text style={styles.modalRecipeText}>{selectedCookie.recipe}</Text>
                
                <Pressable 
                  style={styles.closeButton} 
                  onPress={() => setSelectedCookie(null)}
                >
                  <Text style={styles.closeButtonText}>닫기</Text>
                </Pressable>
              </>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: { padding: 24, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  headerTitle: { fontSize: 22, fontWeight: '800' },
  scrollContainer: { padding: 20 },
  card: { borderRadius: 20, marginBottom: 25, overflow: 'hidden', elevation: 3 },
  cookieImage: { width: '100%', height: 180, resizeMode: 'cover' },
  cardContent: { padding: 20 },
  cookieName: { fontSize: 20, fontWeight: '700', marginBottom: 8 },
  description: { fontSize: 14, color: '#666', marginBottom: 15 },
  recipeButton: { backgroundColor: '#333', padding: 12, borderRadius: 10, alignItems: 'center' },
  recipeButtonText: { color: '#FFF', fontWeight: '600' },
  // 모달 스타일
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: '85%', backgroundColor: '#FFF', borderRadius: 20, padding: 25 },
  modalTitle: { fontSize: 20, fontWeight: '700', marginBottom: 20 },
  modalSectionTitle: { fontSize: 16, fontWeight: '600', color: '#2E7D32', marginBottom: 10 },
  modalRecipeText: { fontSize: 15, lineHeight: 24, color: '#444', marginBottom: 25 },
  closeButton: { backgroundColor: '#F0F0F0', padding: 12, borderRadius: 10, alignItems: 'center' },
  closeButtonText: { fontWeight: '600', color: '#333' }
});