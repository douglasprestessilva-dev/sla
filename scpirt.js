import java.util.Scanner;

public class CalculadoraCalagem {

    public static void main(String[] args) {
        // Criamos um Scanner para ler o que o usuário digita no terminal
        Scanner scanner = new Scanner(System.in);

        System.out.println("=========================================");
        System.out.println("🌱 AGROCALC - VERSÃO TERMINAL (JAVA) 🌱");
        System.out.println("=========================================");
        System.out.println("Por favor, insira os dados da análise de solo:\n");

        // 1. Entrada de dados
        System.out.print("-> CTC total do solo (T): ");
        double ctc = scanner.nextDouble();

        System.out.print("-> Saturação por bases desejada (V2%): ");
        double v2 = scanner.nextDouble();

        System.out.print("-> Saturação por bases atual do solo (V1%): ");
        double v1 = scanner.nextDouble();

        System.out.print("-> PRNT do Calcário (%): ");
        double prnt = scanner.nextDouble();

        // 2. Processamento (Lógica/Fórmula)
        // Fórmula: NC = [CTC * (V2 - V1)] / PRNT
        double nc = (ctc * (v2 - v1)) / prnt;

        // Se o solo já estiver ideal, o cálculo pode dar negativo. Ajustamos para 0.
        if (nc < 0) {
            nc = 0;
        }

        // 3. Saída de dados formatada
        System.out.println("\n=========================================");
        System.out.println("📋 RECOMENDAÇÃO TÉCNICA:");
        System.out.printf("Você deve aplicar: %.2f toneladas de calcário por hectare.%n", nc);
        System.out.println("=========================================");

        // Fechamos o scanner para liberar memória
        scanner.close();
    }
}