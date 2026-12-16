"use client";

import type { Session } from "next-auth";

import { ConfirmModal } from "@/components/ui/confirm-modal";
import { ONBOARDING_PATH, requiresB2bOnboarding } from "@/features/company/onboarding";
import { blockMessageFor } from "@/features/company/utils/labels";

type CartPurchaseBlockModalProps = {
  /** Contexto de compra devolvido pelo WordPress na sessão. */
  context: Session["b2b"];
  /** Exibe as pendências após a tentativa de finalizar a compra. */
  open: boolean;
  /** Fecha o aviso e mantém os itens no carrinho. */
  onClose: () => void;
  /** Abre a etapa adequada para regularizar o cadastro. */
  onReview: (path: string) => void;
};

/**
 * Explica por que a compra foi bloqueada e encaminha à regularização.
 * A autorização continua sendo calculada pelo WordPress.
 */
export function CartPurchaseBlockModal({
  context,
  open,
  onClose,
  onReview,
}: Readonly<CartPurchaseBlockModalProps>) {
  const message = blockMessageFor({
    onboardingStatus: "complete",
    companyStatus: context?.companyStatus ?? null,
    membershipStatus: null,
    canPurchase: false,
    purchaseMode: context?.purchaseMode,
    purchaseBlockReason: context?.purchaseBlockReason,
  });
  const reviewPath = requiresB2bOnboarding(context)
    ? `${ONBOARDING_PATH}?callbackUrl=${encodeURIComponent("/carrinho")}`
    : "/perfil/empresa";

  return (
    <ConfirmModal
      cancelLabel="Voltar ao carrinho"
      confirmLabel="Revisar cadastro"
      description={message?.body ?? "Finalize os dados pendentes do seu cadastro para continuar com a compra."}
      onClose={onClose}
      onConfirm={() => onReview(reviewPath)}
      open={open}
      title={message?.title ?? "Dados pendentes para comprar"}
    />
  );
}
