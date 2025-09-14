import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
} from 'react-native';
import * as Keychain from 'react-native-keychain';


const SecureToken = () => {
  const [token, setToken] = useState(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const creds = await Keychain.getGenericPassword();
        if (creds) setToken(creds.password);
      } catch (e) {
        console.warn('Keychain read failed', e);
      }
    })();
  }, []);

  const saveToken = async () => {
    try {
      await Keychain.setGenericPassword('user', 'dummy_auth_token_123');
      const creds = await Keychain.getGenericPassword();
      if (creds) setToken(creds.password);
    } catch (e) {
      console.warn('Keychain save failed', e);
    }
  };

  const clearToken = async () => {
     setVisible(false);
  };

  return (
    <View style={{ flex: 1 }}>
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}>
        <View style={styles.overlay}>
          <View style={styles.modalCard}>
            <Text style={styles.title}>Secure Token</Text>

            {token ? (
              <>
                <Text style={styles.tokenText}>
                  {token.substr(0, 25)}...
                </Text>
                <TouchableOpacity style={styles.cancelBtn} onPress={clearToken}>
                  <Text style={styles.cancelBtnText}>Close</Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <Text style={styles.noToken}>No token stored yet</Text>
                <TouchableOpacity style={styles.saveBtn} onPress={saveToken}>
                  <Text style={styles.saveBtnText}>Save Dummy Token</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default SecureToken;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalCard: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#222',
    marginBottom: 15,
  },
  tokenText: {
    fontSize: 16,
    color: '#444',
    marginVertical: 10,
    padding: 10,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    width: '100%',
    textAlign: 'center',
  },
  noToken: {
    fontSize: 16,
    color: '#888',
    marginBottom: 15,
  },
  saveBtn: {
    marginTop: 10,
    paddingVertical: 12,
    paddingHorizontal: 25,
    backgroundColor: '#4CAF50',
    borderRadius: 10,
  },
  saveBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  cancelBtn: {
    marginTop: 15,
    paddingVertical: 12,
    paddingHorizontal: 25,
    backgroundColor: '#FF5252',
    borderRadius: 10,
  },
  cancelBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
