# 🚀 API-UI Integration Tests with Playwright

Proiect de testare automată care demonstrează integrarea dintre testele API și UI folosind Playwright, cu implementarea storage state pentru autentificare persistentă.

## 📁 Structura Proiectului

```
tests/
  api-ui/
    api-ui.spec.js      # Testele principale API-UI
helpers/
  api.helper.js         # Helper functions pentru API calls
fixtures/
  storageState.json     # Storage state pentru autentificare
```

## ✨ Funcționalități Implementate

### 🔐 **Autentificare via API cu Storage State**
- Login prin API către `https://reqres.in/api/login`
- Salvarea token-ului în localStorage
- Export storage state în `fixtures/storageState.json`
- Reutilizarea storage-ului în testele UI

### 👤 **Crearea și Validarea Utilizatorilor**
- **API Test**: POST către `https://reqres.in/api/users` cu nume/job custom
- **UI Test**: Afișarea dinamică a utilizatorului creat în interfața web
- **Validări complete**: verificarea datelor prin expect assertions

### 🧪 **Testele Implementate**

1. **Create a user via API and check in UI**
   - Creează un utilizator prin API
   - Afișează datele în HTML dinamic
   - Validează prin UI că datele sunt corecte

2. **Verify storage state is working**
   - Verifică că storage state funcționează corect
   - Validează persistența datelor de autentificare
   - Testează încărcarea localStorage din fișierul salvat

## 🛠️ Optimizări Implementate

### **Performanță**
- ✅ Setup paralel cu `Promise.all()` pentru API și Browser
- ✅ Context management eficient cu proper cleanup
- ✅ Reutilizarea storage state între teste

### **Maintainability**
- ✅ Constante pentru valori hardcoded (`TEST_USER`, `AUTH_EMAIL`)
- ✅ Helper functions reutilizabile
- ✅ Test-id selectors pentru stabilitate

### **Error Handling**
- ✅ Try/finally blocks pentru cleanup garantat
- ✅ Validări precise cu `expect().toHaveProperty()`
- ✅ Type checking pentru date objects

## 🚦 Rularea Testelor

```bash
# Rulează toate testele API-UI
npx playwright test tests/api-ui/api-ui.spec.js

# Rulează cu browser vizibil
npx playwright test tests/api-ui/api-ui.spec.js --headed

# Raport HTML
npx playwright show-report
```

## 📊 Rezultate

```
✅ 2/2 teste trec cu succes
⚡ Timp de execuție: ~10 secunde
🔒 Storage state funcționează perfect
```

## 🔧 Configurație Playwright

Storage state este configurat global în `playwright.config.js`:
```javascript
use: {
  storageState: './fixtures/storageState.json',
  baseURL: 'https://reqres.in'
}
```

## 🎯 API Endpoints Utilizate

- **Login**: `POST https://reqres.in/api/login`
- **Create User**: `POST https://reqres.in/api/users`
- **Base URL**: `https://reqres.in`

## 💡 Features Key

- 🔐 **Storage State Management** - persistența autentificării
- 🔄 **API-UI Integration** - testare end-to-end completă  
- 🧹 **Clean Code** - helper functions și constante
- ⚡ **Performance Optimized** - setup paralel și cleanup eficient
- 📝 **Comprehensive Testing** - validări complete și error handling

---


