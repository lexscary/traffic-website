"use client"

import * as React from "react"
import { read, utils } from "xlsx"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Upload, FileSpreadsheet, AlertCircle } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

interface ExcelUploaderProps {
    onDataLoaded: (data: any[]) => void
}

export function ExcelUploader({ onDataLoaded }: ExcelUploaderProps) {
    const [fileName, setFileName] = React.useState<string | null>(null)
    const [error, setError] = React.useState<string | null>(null)

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        setFileName(file.name)
        setError(null)

        const reader = new FileReader()
        reader.onload = (evt) => {
            try {
                const bstr = evt.target?.result
                const wb = read(bstr, { type: "binary" })
                const wsname = wb.SheetNames[0]
                const ws = wb.Sheets[wsname]
                const data = utils.sheet_to_json(ws)

                if (data.length === 0) {
                    setError("File appears to be empty.")
                    return
                }

                onDataLoaded(data)
            } catch (err) {
                console.error(err)
                setError("Failed to parse Excel file. Ensure it has headers.")
            }
        }
        reader.readAsBinaryString(file)
    }

    return (
        <Card className="border-dashed border-2 border-primary/20 bg-primary/5">
            <CardContent className="flex flex-col items-center justify-center py-10 space-y-4">
                <div className="p-4 bg-background rounded-full shadow-lg">
                    <FileSpreadsheet className="h-8 w-8 text-green-500" />
                </div>
                <div className="text-center">
                    <h3 className="text-lg font-semibold">Upload Traffic Data</h3>
                    <p className="text-sm text-muted-foreground">
                        Supports .xlsx, .xls, .csv
                    </p>
                </div>

                <div className="flex gap-4">
                    <Button asChild variant="outline">
                        <label className="cursor-pointer">
                            <Upload className="mr-2 h-4 w-4" />
                            Select File
                            <input
                                type="file"
                                accept=".xlsx, .xls, .csv"
                                className="hidden"
                                onChange={handleFileUpload}
                            />
                        </label>
                    </Button>
                    {fileName && (
                        <div className="flex items-center text-sm text-green-500 font-medium">
                            {fileName}
                        </div>
                    )}
                </div>

                {error && (
                    <Alert variant="destructive" className="max-w-md mt-4">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Error</AlertTitle>
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}
            </CardContent>
        </Card>
    )
}
