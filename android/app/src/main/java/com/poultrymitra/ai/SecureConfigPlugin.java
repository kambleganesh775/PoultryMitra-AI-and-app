package com.poultrymitra.ai;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.nio.charset.StandardCharsets;

@CapacitorPlugin(name = "SecureConfig")
public class SecureConfigPlugin extends Plugin {
    @PluginMethod
    public void getApiKey(PluginCall call) {
        int[] data = BuildConfig.PM_K_DATA;
        int[] mask = BuildConfig.PM_K_MASK;
        String apiKey = "";
        if (data != null && mask != null && data.length > 0 && data.length == mask.length) {
            byte[] out = new byte[data.length];
            for (int i = 0; i < data.length; i++) {
                out[i] = (byte) ((data[i] ^ mask[i]) & 0xFF);
            }
            apiKey = new String(out, StandardCharsets.UTF_8);
        }
        JSObject ret = new JSObject();
        ret.put("apiKey", apiKey);
        call.resolve(ret);
    }
}
