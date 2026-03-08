MOMİNO logo görseli (PDF'deki giriş görseli):
1) PDF'den görseli PNG olarak dışa aktarın.
2) Bu klasöre "momino-logo.png" adıyla kaydedin.
3) LoginScreen.js içinde logoWrap bölümünde <Text style={styles.logoText}>MOMİNO</Text> 
   yerine şunu kullanın:
   <Image source={require('../../assets/momino-logo.png')} style={{ width: 200, height: 80 }} resizeMode="contain" />
