"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  Send,
  Receipt as Receive,
  BarChart3,
  DollarSign,
  Bitcoin,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  EyeOff,
  Copy,
  CheckCircle,
  AlertCircle,
  Star,
  StarOff,
  History,
  RefreshCw,
  X,
  Check,
  Activity,
  PieChart,
  LineChart,
} from "lucide-react"
import { toast } from "@/hooks/use-toast"

// Dados expandidos de criptomoedas
const cryptoData = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    price: 43250.0,
    change: 2.5,
    volume: "28.5B",
    icon: "₿",
    marketCap: "845B",
    favorite: false,
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    price: 2650.0,
    change: -1.2,
    volume: "15.2B",
    icon: "Ξ",
    marketCap: "318B",
    favorite: true,
  },
  {
    symbol: "BNB",
    name: "Binance Coin",
    price: 315.5,
    change: 3.8,
    volume: "2.1B",
    icon: "⬡",
    marketCap: "48.5B",
    favorite: false,
  },
  {
    symbol: "ADA",
    name: "Cardano",
    price: 0.52,
    change: 5.2,
    volume: "1.8B",
    icon: "₳",
    marketCap: "18.2B",
    favorite: true,
  },
  {
    symbol: "SOL",
    name: "Solana",
    price: 98.75,
    change: -2.1,
    volume: "3.2B",
    icon: "◎",
    marketCap: "42.8B",
    favorite: false,
  },
  {
    symbol: "DOT",
    name: "Polkadot",
    price: 7.25,
    change: 1.8,
    volume: "890M",
    icon: "●",
    marketCap: "9.1B",
    favorite: false,
  },
  {
    symbol: "MATIC",
    name: "Polygon",
    price: 0.89,
    change: 4.2,
    volume: "1.2B",
    icon: "⬟",
    marketCap: "8.3B",
    favorite: false,
  },
  {
    symbol: "AVAX",
    name: "Avalanche",
    price: 38.5,
    change: -0.8,
    volume: "980M",
    icon: "🔺",
    marketCap: "14.1B",
    favorite: false,
  },
]

export default function CoinGBitExchange() {
  const [walletBalance, setWalletBalance] = useState(3987765.0)
  const [showBalance, setShowBalance] = useState(true)
  const [selectedCrypto, setSelectedCrypto] = useState(cryptoData[0])
  const [orderType, setOrderType] = useState("buy")
  const [orderAmount, setOrderAmount] = useState("")
  const [transferAmount, setTransferAmount] = useState("")
  const [pixKey, setPixKey] = useState("")
  const [autoRefresh, setAutoRefresh] = useState(true)
  const [currentTime, setCurrentTime] = useState(new Date())

  const [orders, setOrders] = useState([
    {
      id: 1,
      type: "buy",
      crypto: "BTC",
      amount: 0.5,
      price: 43000,
      status: "open",
      timestamp: "2024-01-15 14:30",
      profit: 0,
    },
    {
      id: 2,
      type: "sell",
      crypto: "ETH",
      amount: 2.0,
      price: 2700,
      status: "filled",
      timestamp: "2024-01-15 13:15",
      profit: 125.5,
    },
    {
      id: 3,
      type: "buy",
      crypto: "BNB",
      amount: 10.0,
      price: 310,
      status: "open",
      timestamp: "2024-01-15 12:45",
      profit: 0,
    },
  ])

  const [pixHistory, setPixHistory] = useState([
    {
      id: 1,
      type: "sent",
      amount: 5000,
      recipient: "user@example.com",
      timestamp: "2024-01-15 15:30",
      status: "completed",
    },
    {
      id: 2,
      type: "received",
      amount: 2500,
      sender: "coingbit.crypto@gmail.com",
      timestamp: "2024-01-15 14:15",
      status: "completed",
    },
    {
      id: 3,
      type: "sent",
      amount: 1200,
      recipient: "coingbit.crypto@gmail.com",
      timestamp: "2024-01-15 13:00",
      status: "completed",
    },
  ])

  // Atualizar horário
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Auto refresh de preços
  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        // Simular flutuação de preços
        cryptoData.forEach((crypto) => {
          const variation = (Math.random() - 0.5) * 0.02 // ±1%
          crypto.price = crypto.price * (1 + variation)
          crypto.change = crypto.change + (Math.random() - 0.5) * 0.5
        })
      }, 5000)
      return () => clearInterval(interval)
    }
  }, [autoRefresh])

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value)
  }

  const formatCrypto = (value: number, symbol: string) => {
    return `${value.toFixed(8)} ${symbol}`
  }

  const calculateProfit = (order: any) => {
    if (order.status === "open") {
      const currentPrice = cryptoData.find((c) => c.symbol === order.crypto)?.price || 0
      const priceDiff = order.type === "buy" ? currentPrice - order.price : order.price - currentPrice
      return priceDiff * order.amount
    }
    return order.profit || 0
  }

  const handleOrder = () => {
    if (!orderAmount) {
      toast({
        title: "Erro",
        description: "Digite o valor da ordem",
        variant: "destructive",
      })
      return
    }

    const newOrder = {
      id: orders.length + 1,
      type: orderType,
      crypto: selectedCrypto.symbol,
      amount: Number.parseFloat(orderAmount),
      price: selectedCrypto.price,
      status: "open",
      timestamp: new Date().toLocaleString("pt-BR"),
      profit: 0,
    }

    setOrders([newOrder, ...orders])
    setOrderAmount("")

    // Atualizar saldo da wallet
    const orderValue = Number.parseFloat(orderAmount)
    if (orderType === "buy") {
      setWalletBalance((prev) => prev - orderValue)
    } else {
      setWalletBalance((prev) => prev + orderValue)
    }

    toast({
      title: "✅ Ordem Executada",
      description: `Ordem de ${orderType === "buy" ? "compra" : "venda"} de ${selectedCrypto.symbol} no valor de ${formatCurrency(orderValue)} foi executada!`,
    })
  }

  const closeOrder = (orderId: number) => {
    const order = orders.find((o) => o.id === orderId)
    if (!order) return

    const profit = calculateProfit(order)

    setOrders(orders.map((o) => (o.id === orderId ? { ...o, status: "filled", profit: profit } : o)))

    // Atualizar saldo com lucro/prejuízo
    setWalletBalance((prev) => prev + profit)

    toast({
      title: "🔴 Ordem Fechada",
      description: `Ordem ${order.crypto} fechada. ${profit >= 0 ? "Lucro" : "Prejuízo"}: ${formatCurrency(Math.abs(profit))}`,
    })
  }

  const handleTransfer = () => {
    if (!transferAmount || !pixKey) {
      toast({
        title: "Erro",
        description: "Preencha todos os campos",
        variant: "destructive",
      })
      return
    }

    const amount = Number.parseFloat(transferAmount)

    if (amount > walletBalance) {
      toast({
        title: "Saldo Insuficiente",
        description: "Você não possui saldo suficiente para esta transferência",
        variant: "destructive",
      })
      return
    }

    // Adicionar ao histórico PIX
    const newTransaction = {
      id: pixHistory.length + 1,
      type: "sent",
      amount: amount,
      recipient: pixKey,
      timestamp: new Date().toLocaleString("pt-BR"),
      status: "completed",
    }

    setPixHistory([newTransaction, ...pixHistory])
    setWalletBalance((prev) => prev - amount)

    toast({
      title: "💸 PIX Enviado",
      description: `Transferência de ${formatCurrency(amount)} enviada para ${pixKey}`,
    })

    setTransferAmount("")
    setPixKey("")
  }

  const copyPixKey = () => {
    navigator.clipboard.writeText("coingbit.crypto@gmail.com")
    toast({
      title: "📋 Copiado!",
      description: "Chave PIX copiada: coingbit.crypto@gmail.com",
    })
  }

  const toggleFavorite = (symbol: string) => {
    const crypto = cryptoData.find((c) => c.symbol === symbol)
    if (crypto) {
      crypto.favorite = !crypto.favorite
      toast({
        title: crypto.favorite ? "⭐ Adicionado aos Favoritos" : "Removido dos Favoritos",
        description: `${crypto.name} ${crypto.favorite ? "adicionado aos" : "removido dos"} favoritos`,
      })
    }
  }

  const totalProfit = orders.filter((o) => o.status === "filled").reduce((sum, order) => sum + (order.profit || 0), 0)

  const openOrdersValue = orders
    .filter((o) => o.status === "open")
    .reduce((sum, order) => sum + order.amount * order.price, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header Melhorado */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                <Bitcoin className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">CoinGBit Exchange</h1>
                <p className="text-sm text-slate-400">Plataforma Profissional de Criptomoedas</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-white font-mono text-sm">{currentTime.toLocaleTimeString("pt-BR")}</p>
                <p className="text-slate-400 text-xs">{currentTime.toLocaleDateString("pt-BR")}</p>
              </div>

              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setAutoRefresh(!autoRefresh)}
                  className={`text-slate-400 ${autoRefresh ? "text-green-400" : ""}`}
                >
                  <RefreshCw className={`w-4 h-4 ${autoRefresh ? "animate-spin" : ""}`} />
                </Button>
              </div>

              <Badge variant="secondary" className="bg-green-500/20 text-green-400 border-green-500/30">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                Online
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Wallet Melhorada */}
          <div className="lg:col-span-1 space-y-4">
            <Card className="bg-gradient-to-br from-purple-600 to-blue-600 border-0 text-white">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center">
                    <Wallet className="w-5 h-5 mr-2" />
                    Minha Carteira
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowBalance(!showBalance)}
                    className="text-white hover:bg-white/20"
                  >
                    {showBalance ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm opacity-80">Saldo Total</p>
                    <p className="text-3xl font-bold">{showBalance ? formatCurrency(walletBalance) : "••••••••"}</p>
                    <div className="flex items-center mt-2">
                      <TrendingUp className="w-4 h-4 mr-1 text-green-300" />
                      <span className="text-sm text-green-300">+2.5% hoje</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="secondary" size="sm" className="bg-white/20 hover:bg-white/30">
                          <Send className="w-4 h-4 mr-2" />
                          Enviar
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="bg-slate-900 border-slate-700">
                        <DialogHeader>
                          <DialogTitle className="text-white">💸 Transferir via PIX</DialogTitle>
                          <DialogDescription className="text-slate-400">
                            Transfira fundos da sua carteira CoinGBit
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="transfer-amount" className="text-white">
                              Valor (BRL)
                            </Label>
                            <Input
                              id="transfer-amount"
                              type="number"
                              placeholder="0.00"
                              value={transferAmount}
                              onChange={(e) => setTransferAmount(e.target.value)}
                              className="bg-slate-800 border-slate-600 text-white"
                            />
                            <p className="text-xs text-slate-400 mt-1">
                              Saldo disponível: {formatCurrency(walletBalance)}
                            </p>
                          </div>
                          <div>
                            <Label htmlFor="pix-key" className="text-white">
                              Chave PIX de Destino
                            </Label>
                            <Input
                              id="pix-key"
                              placeholder="email@exemplo.com"
                              value={pixKey}
                              onChange={(e) => setPixKey(e.target.value)}
                              className="bg-slate-800 border-slate-600 text-white"
                            />
                          </div>
                          <Button onClick={handleTransfer} className="w-full bg-purple-600 hover:bg-purple-700">
                            <Send className="w-4 h-4 mr-2" />
                            Confirmar Transferência
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>

                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="secondary" size="sm" className="bg-white/20 hover:bg-white/30">
                          <Receive className="w-4 h-4 mr-2" />
                          Receber
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="bg-slate-900 border-slate-700">
                        <DialogHeader>
                          <DialogTitle className="text-white">📥 Receber via PIX</DialogTitle>
                          <DialogDescription className="text-slate-400">
                            Use esta chave PIX para receber transferências
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="p-4 bg-slate-800 rounded-lg border border-purple-500/30">
                            <p className="text-sm text-slate-400 mb-2">🔑 Chave PIX da CoinGBit:</p>
                            <div className="flex items-center justify-between bg-slate-700 p-3 rounded">
                              <p className="text-white font-mono text-sm">coingbit.crypto@gmail.com</p>
                              <Button variant="ghost" size="sm" onClick={copyPixKey}>
                                <Copy className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Estatísticas Expandidas */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white text-sm flex items-center">
                  <PieChart className="w-4 h-4 mr-2" />
                  Resumo da Conta
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-400 text-sm">P&L Total</span>
                  <span className={`text-sm font-semibold ${totalProfit >= 0 ? "text-green-400" : "text-red-400"}`}>
                    {totalProfit >= 0 ? "+" : ""}
                    {formatCurrency(totalProfit)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 text-sm">Ordens Abertas</span>
                  <span className="text-white text-sm font-semibold">
                    {orders.filter((o) => o.status === "open").length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 text-sm">Valor em Ordens</span>
                  <span className="text-white text-sm font-semibold">{formatCurrency(openOrdersValue)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 text-sm">Volume 24h</span>
                  <span className="text-white text-sm font-semibold">R$ 2.8M</span>
                </div>
              </CardContent>
            </Card>

            {/* Histórico PIX */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white text-sm flex items-center">
                  <History className="w-4 h-4 mr-2" />
                  Últimas Transações PIX
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {pixHistory.slice(0, 3).map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-2 bg-slate-700/30 rounded">
                    <div className="flex items-center space-x-2">
                      {transaction.type === "sent" ? (
                        <ArrowUpRight className="w-3 h-3 text-red-400" />
                      ) : (
                        <ArrowDownRight className="w-3 h-3 text-green-400" />
                      )}
                      <span className="text-xs text-slate-400">
                        {transaction.type === "sent" ? "Enviado" : "Recebido"}
                      </span>
                    </div>
                    <span
                      className={`text-xs font-semibold ${transaction.type === "sent" ? "text-red-400" : "text-green-400"}`}
                    >
                      {transaction.type === "sent" ? "-" : "+"}
                      {formatCurrency(transaction.amount)}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Área Principal Expandida */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="trading" className="space-y-4">
              <TabsList className="bg-slate-800 border-slate-700">
                <TabsTrigger value="trading" className="data-[state=active]:bg-purple-600">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Trading
                </TabsTrigger>
                <TabsTrigger value="markets" className="data-[state=active]:bg-purple-600">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Mercados
                </TabsTrigger>
                <TabsTrigger value="orders" className="data-[state=active]:bg-purple-600">
                  <DollarSign className="w-4 h-4 mr-2" />
                  Minhas Ordens
                </TabsTrigger>
                <TabsTrigger value="history" className="data-[state=active]:bg-purple-600">
                  <History className="w-4 h-4 mr-2" />
                  Histórico
                </TabsTrigger>
              </TabsList>

              {/* Trading Tab Melhorada */}
              <TabsContent value="trading" className="space-y-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {/* Formulário de Ordem Melhorado */}
                  <Card className="bg-slate-800/50 border-slate-700">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center">
                        <Zap className="w-5 h-5 mr-2" />
                        Criar Ordem
                      </CardTitle>
                      <CardDescription className="text-slate-400">
                        Execute ordens de compra e venda instantaneamente
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex space-x-2">
                        <Button
                          variant={orderType === "buy" ? "default" : "outline"}
                          onClick={() => setOrderType("buy")}
                          className={
                            orderType === "buy"
                              ? "bg-green-600 hover:bg-green-700 flex-1"
                              : "border-slate-600 text-slate-400 flex-1"
                          }
                        >
                          <ArrowUpRight className="w-4 h-4 mr-2" />
                          Comprar
                        </Button>
                        <Button
                          variant={orderType === "sell" ? "default" : "outline"}
                          onClick={() => setOrderType("sell")}
                          className={
                            orderType === "sell"
                              ? "bg-red-600 hover:bg-red-700 flex-1"
                              : "border-slate-600 text-slate-400 flex-1"
                          }
                        >
                          <ArrowDownRight className="w-4 h-4 mr-2" />
                          Vender
                        </Button>
                      </div>

                      <div>
                        <Label className="text-white">Criptomoeda</Label>
                        <Select
                          value={selectedCrypto.symbol}
                          onValueChange={(value) => {
                            const crypto = cryptoData.find((c) => c.symbol === value)
                            if (crypto) setSelectedCrypto(crypto)
                          }}
                        >
                          <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-slate-800 border-slate-700">
                            {cryptoData.map((crypto) => (
                              <SelectItem key={crypto.symbol} value={crypto.symbol} className="text-white">
                                <div className="flex items-center">
                                  <span className="mr-2">{crypto.icon}</span>
                                  {crypto.name} ({crypto.symbol})
                                  {crypto.favorite && <Star className="w-3 h-3 ml-2 text-yellow-400 fill-current" />}
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label className="text-white">Preço Atual</Label>
                        <div className="p-3 bg-slate-700 rounded-md border border-slate-600">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-white font-semibold text-lg">{formatCurrency(selectedCrypto.price)}</p>
                              <p
                                className={`text-sm ${selectedCrypto.change >= 0 ? "text-green-400" : "text-red-400"}`}
                              >
                                {selectedCrypto.change >= 0 ? "+" : ""}
                                {selectedCrypto.change.toFixed(2)}% (24h)
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-slate-400 text-xs">Market Cap</p>
                              <p className="text-white text-sm">{selectedCrypto.marketCap}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div>
                        <Label className="text-white">Valor da Ordem (BRL)</Label>
                        <Input
                          type="number"
                          placeholder="0.00"
                          value={orderAmount}
                          onChange={(e) => setOrderAmount(e.target.value)}
                          className="bg-slate-700 border-slate-600 text-white"
                        />
                        <div className="flex justify-between mt-2">
                          <span className="text-xs text-slate-400">Saldo: {formatCurrency(walletBalance)}</span>
                          <span className="text-xs text-slate-400">
                            ≈{" "}
                            {orderAmount
                              ? (Number.parseFloat(orderAmount) / selectedCrypto.price).toFixed(8)
                              : "0.00000000"}{" "}
                            {selectedCrypto.symbol}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-4 gap-2">
                        {[25, 50, 75, 100].map((percentage) => (
                          <Button
                            key={percentage}
                            variant="outline"
                            size="sm"
                            onClick={() => setOrderAmount(((walletBalance * percentage) / 100).toString())}
                            className="border-slate-600 text-slate-400 hover:bg-slate-700"
                          >
                            {percentage}%
                          </Button>
                        ))}
                      </div>

                      <Button
                        onClick={handleOrder}
                        className={`w-full ${orderType === "buy" ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700"}`}
                        disabled={!orderAmount || Number.parseFloat(orderAmount) <= 0}
                      >
                        <Zap className="w-4 h-4 mr-2" />
                        {orderType === "buy" ? "Executar Compra" : "Executar Venda"}
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Visão Geral do Mercado Melhorada */}
                  <Card className="bg-slate-800/50 border-slate-700">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center">
                        <Activity className="w-5 h-5 mr-2" />
                        Top Moedas
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {cryptoData.slice(0, 5).map((crypto) => (
                          <div
                            key={crypto.symbol}
                            className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors cursor-pointer"
                            onClick={() => setSelectedCrypto(crypto)}
                          >
                            <div className="flex items-center space-x-3">
                              <span className="text-2xl">{crypto.icon}</span>
                              <div>
                                <div className="flex items-center">
                                  <p className="text-white font-semibold">{crypto.symbol}</p>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      toggleFavorite(crypto.symbol)
                                    }}
                                    className="ml-2 p-0 h-auto"
                                  >
                                    {crypto.favorite ? (
                                      <Star className="w-3 h-3 text-yellow-400 fill-current" />
                                    ) : (
                                      <StarOff className="w-3 h-3 text-slate-400" />
                                    )}
                                  </Button>
                                </div>
                                <p className="text-slate-400 text-sm">{crypto.name}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-white font-semibold">{formatCurrency(crypto.price)}</p>
                              <div className="flex items-center">
                                {crypto.change >= 0 ? (
                                  <TrendingUp className="w-3 h-3 text-green-400 mr-1" />
                                ) : (
                                  <TrendingDown className="w-3 h-3 text-red-400 mr-1" />
                                )}
                                <span className={`text-sm ${crypto.change >= 0 ? "text-green-400" : "text-red-400"}`}>
                                  {crypto.change >= 0 ? "+" : ""}
                                  {crypto.change.toFixed(2)}%
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Mercados Tab Melhorada */}
              <TabsContent value="markets">
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center justify-between">
                      <span className="flex items-center">
                        <LineChart className="w-5 h-5 mr-2" />
                        Mercado de Criptomoedas
                      </span>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className="border-slate-600 text-slate-400 bg-transparent">
                          <Star className="w-4 h-4 mr-2" />
                          Favoritos
                        </Button>
                        <Button variant="outline" size="sm" className="border-slate-600 text-slate-400 bg-transparent">
                          <RefreshCw className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardTitle>
                    <CardDescription className="text-slate-400">
                      Preços em tempo real e estatísticas completas de mercado
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {cryptoData.map((crypto) => (
                        <div
                          key={crypto.symbol}
                          className="flex items-center justify-between p-4 bg-slate-700/20 rounded-lg hover:bg-slate-700/40 transition-colors border border-slate-700/50"
                        >
                          <div className="flex items-center space-x-4">
                            <span className="text-3xl">{crypto.icon}</span>
                            <div>
                              <div className="flex items-center space-x-2">
                                <h3 className="text-white font-semibold">{crypto.name}</h3>
                                <Badge variant="outline" className="text-xs border-slate-600 text-slate-400">
                                  {crypto.symbol}
                                </Badge>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => toggleFavorite(crypto.symbol)}
                                  className="p-0 h-auto"
                                >
                                  {crypto.favorite ? (
                                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                  ) : (
                                    <StarOff className="w-4 h-4 text-slate-400" />
                                  )}
                                </Button>
                              </div>
                              <p className="text-slate-400 text-sm">Market Cap: {crypto.marketCap}</p>
                            </div>
                          </div>

                          <div className="flex items-center space-x-6">
                            <div className="text-right">
                              <p className="text-white font-semibold text-lg">{formatCurrency(crypto.price)}</p>
                              <p className="text-slate-400 text-sm">Volume: {crypto.volume}</p>
                            </div>

                            <div className="text-right">
                              <Badge
                                variant={crypto.change >= 0 ? "default" : "destructive"}
                                className={`${crypto.change >= 0 ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700"}`}
                              >
                                {crypto.change >= 0 ? (
                                  <TrendingUp className="w-3 h-3 mr-1" />
                                ) : (
                                  <TrendingDown className="w-3 h-3 mr-1" />
                                )}
                                {crypto.change >= 0 ? "+" : ""}
                                {crypto.change.toFixed(2)}%
                              </Badge>
                            </div>

                            <div className="flex space-x-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  setSelectedCrypto(crypto)
                                  setOrderType("buy")
                                }}
                                className="border-green-600 text-green-400 hover:bg-green-600 hover:text-white"
                              >
                                Comprar
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  setSelectedCrypto(crypto)
                                  setOrderType("sell")
                                }}
                                className="border-red-600 text-red-400 hover:bg-red-600 hover:text-white"
                              >
                                Vender
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Ordens Tab Melhorada */}
              <TabsContent value="orders">
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center justify-between">
                      <span className="flex items-center">
                        <DollarSign className="w-5 h-5 mr-2" />
                        Minhas Ordens
                      </span>
                      <div className="flex space-x-2">
                        <Badge variant="secondary" className="bg-yellow-600/20 text-yellow-400">
                          {orders.filter((o) => o.status === "open").length} Abertas
                        </Badge>
                        <Badge variant="secondary" className="bg-green-600/20 text-green-400">
                          {orders.filter((o) => o.status === "filled").length} Executadas
                        </Badge>
                      </div>
                    </CardTitle>
                    <CardDescription className="text-slate-400">
                      Gerencie suas ordens ativas e visualize o histórico completo
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {orders.map((order) => {
                        const profit = calculateProfit(order)
                        return (
                          <div
                            key={order.id}
                            className="flex items-center justify-between p-4 bg-slate-700/20 rounded-lg border border-slate-700/50"
                          >
                            <div className="flex items-center space-x-4">
                              <Badge
                                variant={order.type === "buy" ? "default" : "destructive"}
                                className={`${order.type === "buy" ? "bg-green-600" : "bg-red-600"} min-w-[80px] justify-center`}
                              >
                                {order.type === "buy" ? "COMPRA" : "VENDA"}
                              </Badge>
                              <div>
                                <div className="flex items-center space-x-2">
                                  <p className="text-white font-semibold">{order.crypto}</p>
                                  <span className="text-slate-400">•</span>
                                  <p className="text-slate-400 text-sm">{formatCrypto(order.amount, order.crypto)}</p>
                                </div>
                                <p className="text-slate-400 text-xs">{order.timestamp}</p>
                              </div>
                            </div>

                            <div className="text-right">
                              <p className="text-white font-semibold">{formatCurrency(order.price)}</p>
                              <p className="text-slate-400 text-sm">
                                Total: {formatCurrency(order.amount * order.price)}
                              </p>
                            </div>

                            <div className="text-right">
                              <p className={`font-semibold ${profit >= 0 ? "text-green-400" : "text-red-400"}`}>
                                {profit >= 0 ? "+" : ""}
                                {formatCurrency(profit)}
                              </p>
                              <p className="text-slate-400 text-xs">
                                {order.status === "open" ? "P&L Atual" : "P&L Final"}
                              </p>
                            </div>

                            <div className="flex items-center space-x-2">
                              <Badge
                                variant={order.status === "open" ? "secondary" : "default"}
                                className={`${order.status === "open" ? "bg-yellow-600/20 text-yellow-400" : "bg-green-600/20 text-green-400"}`}
                              >
                                {order.status === "open" ? (
                                  <AlertCircle className="w-3 h-3 mr-1" />
                                ) : (
                                  <CheckCircle className="w-3 h-3 mr-1" />
                                )}
                                {order.status === "open" ? "ABERTA" : "EXECUTADA"}
                              </Badge>
                              {order.status === "open" && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => closeOrder(order.id)}
                                  className="border-red-600 text-red-400 hover:bg-red-600 hover:text-white bg-transparent"
                                >
                                  <X className="w-3 h-3 mr-1" />
                                  Fechar
                                </Button>
                              )}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Nova Tab de Histórico */}
              <TabsContent value="history">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <Card className="bg-slate-800/50 border-slate-700">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center">
                        <History className="w-5 h-5 mr-2" />
                        Histórico de Trading
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {orders
                          .filter((o) => o.status === "filled")
                          .map((order) => (
                            <div
                              key={order.id}
                              className="flex items-center justify-between p-3 bg-slate-700/30 rounded"
                            >
                              <div className="flex items-center space-x-3">
                                <Badge variant={order.type === "buy" ? "default" : "destructive"} className="text-xs">
                                  {order.type.toUpperCase()}
                                </Badge>
                                <span className="text-white">{order.crypto}</span>
                              </div>
                              <div className="text-right">
                                <p className="text-white text-sm">{formatCurrency(order.amount * order.price)}</p>
                                <p
                                  className={`text-xs ${(order.profit || 0) >= 0 ? "text-green-400" : "text-red-400"}`}
                                >
                                  {(order.profit || 0) >= 0 ? "+" : ""}
                                  {formatCurrency(order.profit || 0)}
                                </p>
                              </div>
                            </div>
                          ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-800/50 border-slate-700">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center">
                        <Send className="w-5 h-5 mr-2" />
                        Histórico PIX
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {pixHistory.map((transaction) => (
                          <div
                            key={transaction.id}
                            className="flex items-center justify-between p-3 bg-slate-700/30 rounded"
                          >
                            <div className="flex items-center space-x-3">
                              {transaction.type === "sent" ? (
                                <ArrowUpRight className="w-4 h-4 text-red-400" />
                              ) : (
                                <ArrowDownRight className="w-4 h-4 text-green-400" />
                              )}
                              <div>
                                <p className="text-white text-sm">
                                  {transaction.type === "sent" ? "Enviado" : "Recebido"}
                                </p>
                                <p className="text-slate-400 text-xs">{transaction.timestamp}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p
                                className={`font-semibold ${transaction.type === "sent" ? "text-red-400" : "text-green-400"}`}
                              >
                                {transaction.type === "sent" ? "-" : "+"}
                                {formatCurrency(transaction.amount)}
                              </p>
                              <Badge variant="secondary" className="text-xs bg-green-600/20 text-green-400">
                                <Check className="w-2 h-2 mr-1" />
                                Concluído
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}

