// services/deviceAuthService.js
import * as Application from 'expo-application';
import { Platform } from 'react-native';
import { supabase } from './supabaseClient';

export const getDeviceId = async () => {
  if (Platform.OS === 'android') {
    return Application.getAndroidId();
  } else {
    // Fallback for testing on non-Android platforms
    return 'dev-simulator-id';
  }
};

export const checkDeviceAuthorization = async (deviceId) => {
  if (!deviceId) return { authorized: false };

  try {
    const cleanId = deviceId.trim();
    const { data, error } = await supabase
      .from('G.M.Tutor_Manual')
      .select('device_id')
      .eq('device_id', cleanId); // removed .single() to avoid PGRST116 on empty

    if (error) {
      return { authorized: false };
    }

    if (data && data.length > 0) {
      return { authorized: true };
    } else {
      return { authorized: false };
    }
  } catch (err) {
    return { authorized: false };
  }
};
