package com.medsphere.common.utils;

public class MrnGenerator {
    public static String generate() {
        return "MRN-" + System.currentTimeMillis();
    }
}
