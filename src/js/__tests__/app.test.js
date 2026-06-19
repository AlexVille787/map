import { ErrorRepository } from "../app";

describe("ErrorRepository", () => {
  let errorRepo;

  beforeEach(() => {
    errorRepo = new ErrorRepository();
  });

  describe("translate method", () => {
    test("returns correct message for code 100", () => {
      expect(errorRepo.translate(100)).toBe("Продолжить выполнение");
    });

    test("returns correct message for code 101", () => {
      expect(errorRepo.translate(101)).toBe("Смена протокола");
    });

    test("returns correct message for code 200", () => {
      expect(errorRepo.translate(200)).toBe("Успешно");
    });

    test("returns correct message for code 201", () => {
      expect(errorRepo.translate(201)).toBe("Создано");
    });

    test("returns correct message for code 202", () => {
      expect(errorRepo.translate(202)).toBe("Принято");
    });

    test("returns correct message for code 300", () => {
      expect(errorRepo.translate(300)).toBe("Множественный выбор");
    });

    test("returns correct message for code 301", () => {
      expect(errorRepo.translate(301)).toBe("Перемещён навсегда");
    });

    test("returns correct message for code 302", () => {
      expect(errorRepo.translate(302)).toBe("Найдено");
    });

    test("returns correct message for code 400", () => {
      expect(errorRepo.translate(400)).toBe("Неверный запрос");
    });

    test("returns correct message for code 401", () => {
      expect(errorRepo.translate(401)).toBe("Не авторизован");
    });

    test("returns correct message for code 403", () => {
      expect(errorRepo.translate(403)).toBe("Доступ запрещён");
    });

    test("returns correct message for code 404", () => {
      expect(errorRepo.translate(404)).toBe("Не найдено");
    });

    test("returns correct message for code 500", () => {
      expect(errorRepo.translate(500)).toBe("Внутренняя ошибка сервера");
    });

    test("returns correct message for code 501", () => {
      expect(errorRepo.translate(501)).toBe("Не реализовано");
    });

    test("returns correct message for code 502", () => {
      expect(errorRepo.translate(502)).toBe("Плохой шлюз");
    });

    test("returns correct message for code 503", () => {
      expect(errorRepo.translate(503)).toBe("Сервис недоступен");
    });

    test("returns 'Unknown error' for non-existent code 999", () => {
      expect(errorRepo.translate(999)).toBe("Unknown error");
    });

    test("handles string number correctly", () => {
      expect(errorRepo.translate("200")).toBe("Unknown error");
    });
  });
});
