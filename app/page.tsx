"use client"

import { useState } from "react"
import { P2PProvider, type PurchaseRequisition, type PurchaseOrder } from "@/context/p2p-context"
import PrCreationScreen from "@/components/pr-creation-screen"
import PrApprovalScreen from "@/components/pr-approval-screen"
import PoCreationScreen from "@/components/po-creation-screen"
import PoApprovalScreen from "@/components/po-approval-screen"
import GrCreationScreen from "@/components/gr-creation-screen"
import StockViewScreen from "@/components/stock-view-screen"
import IssueEntryScreen from "@/components/issue-entry-screen"
import DashboardScreen from "@/components/dashboard-screen"
import PrRegisterScreen from "@/components/pr-register-screen"
import PoRegisterScreen from "@/components/po-register-screen"
import GrRegisterScreen from "@/components/gr-register-screen"
import ChatbotScreen from "@/components/chatbot-screen" // New import
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import {
  FileTextIcon,
  CheckCircleIcon,
  ShoppingCartIcon,
  TruckIcon,
  PackageIcon,
  ArrowUpRightIcon,
  LayoutDashboardIcon,
  ScrollTextIcon,
  MessageSquareIcon, // New import
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

type P2PStep =
  | "main-menu"
  | "create-pr"
  | "approve-pr"
  | "create-po"
  | "approve-po"
  | "create-gr"
  | "view-stock"
  | "issue-item"
  | "view-dashboard"
  | "view-pr-register"
  | "view-po-register"
  | "view-gr-register"

export default function P2PCycleProgram() {
  const [currentStep, setCurrentStep] = useState<P2PStep>("main-menu")
  const [selectedPrForPo, setSelectedPrForPo] = useState<PurchaseRequisition | null>(null)
  const [selectedPoForGr, setSelectedPoForGr] = useState<PurchaseOrder | null>(null)

  const handlePrApproved = (pr: PurchaseRequisition) => {
    setSelectedPrForPo(pr)
    setCurrentStep("create-po")
  }

  const handlePoApproved = (po: PurchaseOrder) => {
    setSelectedPoForGr(po)
    setCurrentStep("create-gr")
  }

  const handleBackToMainMenu = () => {
    setCurrentStep("main-menu")
    setSelectedPrForPo(null)
    setSelectedPoForGr(null)
  }

  return (
    <P2PProvider>
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-cyan-900 p-4">
        {currentStep === "main-menu" && (
          <Card className="w-full max-w-md mx-auto animate-fade-in border-slate-700">
            <CardHeader className="bg-gradient-to-r from-slate-900 to-cyan-700 text-white rounded-t-lg py-6">
              <CardTitle className="text-center text-3xl font-extrabold drop-shadow-md">Store Inventory Module</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 p-6">
              <Button onClick={() => setCurrentStep("create-pr")} className="flex items-center justify-start gap-3">
                <FileTextIcon className="h-5 w-5" /> 1. Create Purchase Requisition
              </Button>
              <Button onClick={() => setCurrentStep("approve-pr")} className="flex items-center justify-start gap-3">
                <CheckCircleIcon className="h-5 w-5" /> 2. PR Approval
              </Button>
              <Button onClick={() => setCurrentStep("create-po")} className="flex items-center justify-start gap-3">
                <ShoppingCartIcon className="h-5 w-5" /> 3. Create Purchase Order
              </Button>
              <Button onClick={() => setCurrentStep("approve-po")} className="flex items-center justify-start gap-3">
                <CheckCircleIcon className="h-5 w-5" /> 4. PO Approval
              </Button>
              <Button onClick={() => setCurrentStep("create-gr")} className="flex items-center justify-start gap-3">
                <TruckIcon className="h-5 w-5" /> 5. Create Goods Receipt
              </Button>
              <Button onClick={() => setCurrentStep("view-stock")} className="flex items-center justify-start gap-3">
                <PackageIcon className="h-5 w-5" /> 6. View Stock Levels
              </Button>
              <Button onClick={() => setCurrentStep("issue-item")} className="flex items-center justify-start gap-3">
                <ArrowUpRightIcon className="h-5 w-5" /> 7. Issue Stock
              </Button>

              {/* Reports Dropdown Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button className="w-full flex items-center justify-start gap-3">
                    <ScrollTextIcon className="h-5 w-5" /> 8. Reports
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-[calc(100%-2rem)]">
                  <DropdownMenuItem onClick={() => setCurrentStep("view-dashboard")}>
                    <LayoutDashboardIcon className="mr-2 h-4 w-4" /> View Dashboard
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setCurrentStep("view-pr-register")}>
                    <FileTextIcon className="mr-2 h-4 w-4" /> Purchase Requisition Register
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setCurrentStep("view-po-register")}>
                    <ShoppingCartIcon className="mr-2 h-4 w-4" /> Purchase Order Register
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setCurrentStep("view-gr-register")}>
                    <TruckIcon className="mr-2 h-4 w-4" /> Goods Receipt Register
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>


            </CardContent>
          </Card>
        )}
        {currentStep === "create-pr" && (
          <PrCreationScreen onSuccess={handleBackToMainMenu} onBack={handleBackToMainMenu} />
        )}
        {currentStep === "approve-pr" && (
          <PrApprovalScreen onBack={handleBackToMainMenu} onSelectPR={handlePrApproved} />
        )}
        {currentStep === "create-po" && (
          <PoCreationScreen
            onSuccess={handleBackToMainMenu}
            onBack={handleBackToMainMenu}
            selectedPrForPo={selectedPrForPo}
          />
        )}
        {currentStep === "approve-po" && (
          <PoApprovalScreen onBack={handleBackToMainMenu} onSelectPO={handlePoApproved} />
        )}
        {currentStep === "create-gr" && (
          <GrCreationScreen
            onSuccess={handleBackToMainMenu}
            onBack={handleBackToMainMenu}
            selectedPoForGr={selectedPoForGr}
          />
        )}
        {currentStep === "view-stock" && <StockViewScreen onBack={handleBackToMainMenu} />}
        {currentStep === "issue-item" && (
          <IssueEntryScreen onSuccess={handleBackToMainMenu} onBack={handleBackToMainMenu} />
        )}
        {currentStep === "view-dashboard" && <DashboardScreen onBack={handleBackToMainMenu} />}
        {currentStep === "view-pr-register" && <PrRegisterScreen onBack={handleBackToMainMenu} />}
        {currentStep === "view-po-register" && <PoRegisterScreen onBack={handleBackToMainMenu} />}
        {currentStep === "view-gr-register" && <GrRegisterScreen onBack={handleBackToMainMenu} />}
      </div>
    </P2PProvider>
  )
}
