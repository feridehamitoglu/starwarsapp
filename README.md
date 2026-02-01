# ⭐ Star Wars Starships App

Bu proje, **Star Wars evrenindeki uzay gemilerini** listeleyen ve detaylarını gösteren bir **React** uygulamasıdır.  
Veriler, açık kaynak **SWAPI (Star Wars API)** üzerinden çekilmektedir.

---

## 🚀 Özellikler

- 🛸 Star Wars uzay gemilerini listeleme  
- 🔍 İsim veya model ile arama (debounce ile)  
- ➕ Sayfalı yapı (Load More)  
- 📄 Detay sayfası (React Router)  
- ⏳ Yüklenme durumları  
- 🔙 Detay sayfasından geri dönüş  

---

## 🧰 Kullanılan Teknolojiler

- **React**
- **React Router DOM**
- **Axios**
- **SWAPI (https://swapi.dev)**
- **CSS**

---

## 📸 Uygulama Yapısı

### Ana Sayfa
- Uzay gemileri kart yapısında listelenir
- Arama input’u ile filtreleme yapılabilir
- `Load More` butonu ile yeni sayfalar yüklenir

### Detay Sayfası
- Seçilen uzay gemisinin:
  - Model
  - Hyperdrive Rating
  - Passenger
  - Speed
  - Manufacturer
  - Crew
  - Cargo Capacity  
  bilgileri gösterilir

---

## 🧠 Önemli Noktalar

- API çağrıları **Axios** ile yapılmıştır
- Arama işlemi **debounce** ile optimize edilmiştir
- Route yapısı:
  ```txt
