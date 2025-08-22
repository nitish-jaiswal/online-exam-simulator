package com.efe.examSimulator.exam.submission.admin.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class VApiResponse<T> {

    private boolean success;
    private String message;
    private T token;

    public static <T> VApiResponse<T> success(String message, T data) {
        return new VApiResponse<>(true, message, data);
    }

    public static <T> VApiResponse<T> success(String message) {
        return new VApiResponse<>(true, message, null);
    }

    public static <T> VApiResponse<T> error(String message) {
        return new VApiResponse<>(false, message, null);
    }

    public static <T> VApiResponse<T> error(String message, T data) {
        return new VApiResponse<>(false, message, data);
    }
}